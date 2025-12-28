using System;
using System.Collections.Generic;
using System.Data.Entity;
using System.IO;
using System.Linq;
using System.Web;
using System.Web.Mvc;
using WebBanGiayMVC.Models;

namespace WebBanGiayMVC.Controllers
{
    public class AdminController : Controller
    {
        private readonly QLBanGiayEntities db = new QLBanGiayEntities();

        public ActionResult Dashboard()
        {
            // ====== DOANH THU THEO NGÀY ======
            var revenueData = db.DonHang
            .Where(dh => dh.TrangThai != "Đã hủy" && dh.NgayDat != null)
            .GroupBy(dh => DbFunctions.TruncateTime(dh.NgayDat))
            .Select(g => new
            {
                Date = g.Key,
                RevenueUnit = g.Sum(x => x.TongTien) / 1000000
            })
            .OrderBy(x => x.Date)
            .ToList();


            var model = new AdminDashboardVM
            {
                
                TotalProducts = db.SanPham.Count(sp => sp.TrangThai == true),

                
                TotalOrders = db.DonHang.Count(),

               
                TotalRevenue = db.DonHang
                    .Where(dh => dh.TrangThai != "Đã hủy")
                    .Sum(dh => (decimal?)dh.TongTien) ?? 0,

                
                LowStockProducts = db.SanPham.Count(sp => sp.SoLuongTon <= 3),

                // ===== BIỂU ĐỒ =====
                RevenueLabels = revenueData
                    .Select(x => x.Date.Value.ToString("dd/MM"))
                    .ToList(),

                RevenueValues = revenueData
                    .Select(x => x.RevenueUnit)
                    .ToList()
            };

            return View(model);
        }

        public ActionResult SanPhams()
        {
            var products = db.SanPham
                .Include(sp => sp.DanhMuc)
                .OrderByDescending(sp => sp.MaSP)
                .ToList();

            return View(products);
        }

        public ActionResult ThemSanPhams()
        {
            var model = new SanPham
            {
                TrangThai = true // mặc định đang bán
            };

            ViewBag.MaDM = new SelectList(db.DanhMuc, "MaDM", "TenDM");
            return View(model);
        }


        [HttpPost]
        [ValidateAntiForgeryToken]
        public ActionResult ThemSanPhams(SanPham sp, HttpPostedFileBase upload)
        {
            if (upload != null && upload.ContentLength > 0)
            {
                string fileName = Guid.NewGuid() + Path.GetExtension(upload.FileName);
                string path = Server.MapPath("~/Content/images/" + fileName);
                upload.SaveAs(path);
                sp.HinhAnh = fileName;
            }

            sp.TrangThai = sp.TrangThai ?? false;

            db.SanPham.Add(sp);
            db.SaveChanges();

            return RedirectToAction("SanPhams");
        }

        public ActionResult SuaSanPhams(int id)
        {
            var sp = db.SanPham.Find(id);
            if (sp == null) return HttpNotFound();

            ViewBag.MaDM = new SelectList(db.DanhMuc, "MaDM", "TenDM", sp.MaDM);
            return View(sp);
        }

        [HttpPost]
        public ActionResult SuaSanPhams(
    SanPham model,
    HttpPostedFileBase upload,
    string HinhAnhCu)
        {
            var sp = db.SanPham.Find(model.MaSP);
            if (sp == null) return HttpNotFound();

            // ====== CẬP NHẬT THÔNG TIN ======
            sp.TenSP = model.TenSP;
            sp.GiaBan = model.GiaBan;
            sp.SoLuongTon = model.SoLuongTon;
            sp.MauSac = model.MauSac;
            sp.KichCo = model.KichCo;
            sp.MoTa = model.MoTa;
            sp.TrangThai = model.TrangThai;

            // ====== XỬ LÝ ẢNH ======
            if (upload != null && upload.ContentLength > 0)
            {
                // Tên ảnh mới
                string fileName = Guid.NewGuid() + Path.GetExtension(upload.FileName);
                string path = Server.MapPath("~/Content/images/" + fileName);

                upload.SaveAs(path);

                // ❌ XÓA ẢNH CŨ (nếu có)
                if (!string.IsNullOrEmpty(HinhAnhCu))
                {
                    string oldPath = Server.MapPath("~/Content/images/" + HinhAnhCu);
                    if (System.IO.File.Exists(oldPath))
                        System.IO.File.Delete(oldPath);
                }

                // ✅ GÁN ẢNH MỚI
                sp.HinhAnh = fileName;
            }
            else
            {
                // ❗ KHÔNG UP ẢNH → GIỮ ẢNH CŨ
                sp.HinhAnh = HinhAnhCu;
            }

            db.SaveChanges();
            return RedirectToAction("SanPhams");
        }



        public ActionResult XoaSanPhams(int? id)
        {
            if (id == null) return HttpNotFound();

            var sp = db.SanPham.Find(id);
            if (sp == null) return HttpNotFound();

            return View(sp);
        }

        [HttpPost, ActionName("XoaSanPhams")]
        [ValidateAntiForgeryToken]
        public ActionResult XoaSanPhams(int MaSP)
        {
            var sp = db.SanPham.Find(MaSP);
            if (sp != null)
            {
                sp.TrangThai = false; // Ẩn sản phẩm
                db.SaveChanges();
            }

            return RedirectToAction("SanPhams");
        }

        // ====== QUẢN LÝ ĐƠN HÀNG ======
        public ActionResult DonHangs()
        {
            var list = db.DonHang
                .Include(d => d.ChiTietDonHang)
                .OrderByDescending(d => d.NgayDat)
                .ToList();

            return View(list);
        }

        public ActionResult ChiTietDonHang(int id)
        {
            var donHang = db.DonHang
                .Include(d => d.ChiTietDonHang.Select(ct => ct.SanPham))
                .FirstOrDefault(d => d.MaDH == id);

            if (donHang == null)
                return HttpNotFound();

            return View(donHang);
        }

        [HttpPost]
        public ActionResult CapNhatTrangThai(int id, string trangThai)
        {
            var dh = db.DonHang.Find(id);
            if (dh == null) return HttpNotFound();

            dh.TrangThai = trangThai;
            db.SaveChanges();

            return RedirectToAction("DonHangs");
        }

        public ActionResult KhuyenMais()
        {
            var list = db.KhuyenMai
                .Include(km => km.SanPham)
                .OrderByDescending(km => km.MaKM)
                .ToList();

            return View(list);
        }


        public ActionResult ThemKhuyenMai()
        {
            ViewBag.MaSP = new SelectList(db.SanPham, "MaSP", "TenSP");
            return View();
        }

        [HttpPost]
        public ActionResult ThemKhuyenMai(KhuyenMai km)
        {
            if (ModelState.IsValid)
            {
                db.KhuyenMai.Add(km);
                db.SaveChanges();
                return RedirectToAction("KhuyenMais");
            }

            ViewBag.MaSP = new SelectList(db.SanPham, "MaSP", "TenSP", km.MaSP);
            return View(km);
        }


        public ActionResult SuaKhuyenMai(int id)
        {
            var km = db.KhuyenMai.Find(id);
            if (km == null) return HttpNotFound();

            ViewBag.MaSP = new SelectList(db.SanPham, "MaSP", "TenSP", km.MaSP);
            return View(km);
        }

        [HttpPost]
        public ActionResult SuaKhuyenMai(KhuyenMai km)
        {
            if (ModelState.IsValid)
            {
                db.Entry(km).State = EntityState.Modified;
                db.SaveChanges();
                return RedirectToAction("KhuyenMais");
            }

            ViewBag.MaSP = new SelectList(db.SanPham, "MaSP", "TenSP", km.MaSP);
            return View(km);
        }


        public ActionResult XoaKhuyenMai(int id)
        {
            var km = db.KhuyenMai.Find(id);
            return View(km);
        }

        [HttpPost, ActionName("XoaKhuyenMai")]
        public ActionResult XacNhanXoaKhuyenMai(int id)
        {
            var km = db.KhuyenMai.Find(id);
            db.KhuyenMai.Remove(km);
            db.SaveChanges();
            return RedirectToAction("KhuyenMais");
        }

        public ActionResult NguoiDungs()
        {
            var users = db.NguoiDung
                          .OrderByDescending(u => u.NgayTao)
                          .ToList();

            return View(users);
        }

        public ActionResult KhoaNguoiDung(int id)
        {
            var user = db.NguoiDung.Find(id);
            if (user != null && user.VaiTro != "Admin")
            {
                user.TrangThai = false;
                db.SaveChanges();
            }
            return RedirectToAction("NguoiDungs");
        }

        public ActionResult MoKhoaNguoiDung(int id)
        {
            var user = db.NguoiDung.Find(id);
            if (user != null)
            {
                user.TrangThai = true;
                db.SaveChanges();
            }
            return RedirectToAction("NguoiDungs");
        }

        public ActionResult ChiTietNguoiDung(int id)
        {
            var user = db.NguoiDung.Find(id);
            if (user == null) return HttpNotFound();
            return View(user);
        }

    }
}