using System;
using System.Collections.Generic;
using System.Data;
using System.Data.Entity;
using System.Linq;
using System.Net;
using System.Web;
using System.Web.Mvc;
using WebBanGiayMVC.Models;
using WebBanGiayMVC.Models.ViewModels;

namespace WebBanGiayMVC.Controllers
{
    public class SanPhamsController : Controller
    {
        private readonly QLBanGiayEntities db = new QLBanGiayEntities();

        // GET: /SanPham/Index
        public ActionResult Index(int? page, string danhMuc, string gia, string sort, string kw)
        {
            const int pageSize = 9;
            int pageNumber = page ?? 1;

            var query = db.SanPham
                          .Include("DanhMuc") 
                          .Where(s => s.TrangThai == true);

            if (!string.IsNullOrWhiteSpace(kw))
            {
                query = query.Where(s =>
                    s.TenSP.Contains(kw) ||
                    s.MoTa.Contains(kw)
                );
            }

            if (!string.IsNullOrEmpty(danhMuc))
            {
                query = query.Where(s => s.DanhMuc.MaCode == danhMuc);
            }

            if (!string.IsNullOrEmpty(gia))
            {
                var arr = gia.Split('-');
                decimal min = decimal.Parse(arr[0]);
                decimal max = arr.Length > 1 ? decimal.Parse(arr[1]) : decimal.MaxValue;
                query = query.Where(s => s.GiaBan >= min && s.GiaBan <= max);
            }

            IQueryable<SanPham> sortedQuery = query;

            switch (sort)
            {
                case "gia_tang":
                    sortedQuery = query.OrderBy(s => s.GiaBan);
                    break;
                case "gia_giam":
                    sortedQuery = query.OrderByDescending(s => s.GiaBan);
                    break;
                case "ten_az":
                    sortedQuery = query.OrderBy(s => s.TenSP);
                    break;
                case "ten_za":
                    sortedQuery = query.OrderByDescending(s => s.TenSP);
                    break;
                default:
                    sortedQuery = query.OrderByDescending(s => s.MaSP);
                    break;
            }

            int totalItems = sortedQuery.Count();
            int totalPages = (int)Math.Ceiling(totalItems / (double)pageSize);

            var sanPhams = sortedQuery
                .Skip((pageNumber - 1) * pageSize)
                .Take(pageSize)
                .ToList();

            ViewBag.DanhMucHienTai = danhMuc ?? "";
            ViewBag.GiaHienTai = gia ?? "";
            ViewBag.SortHienTai = sort ?? "";
            ViewBag.PageHienTai = pageNumber;
            ViewBag.TotalPages = totalPages;
            ViewBag.TotalItems = totalItems;

            ViewBag.DanhMucList = db.DanhMuc
                .Where(d => d.TrangThai == true)
                .Select(d => new SelectListItem
                {
                    Value = d.MaCode,
                    Text = d.TenDM,
                    Selected = d.MaCode == danhMuc
                }).ToList();

            DateTime now = DateTime.Now;

            foreach (var sp in sanPhams)
            {
                var km = db.KhuyenMai.FirstOrDefault(x =>
                    x.MaSP == sp.MaSP &&
                    x.TrangThai == true &&
                    x.SoLuongApDung > 0 &&
                    x.NgayBatDau <= now &&
                    x.NgayKetThuc >= now
                );

                if (km != null)
                {
                    decimal giaGiam = sp.GiaBan - (sp.GiaBan * km.PhanTramGiam / 100);

                    giaGiam = Math.Round(giaGiam / 1000) * 1000;

                    sp.GiaKhuyenMai = giaGiam;
                }
                else
                {
                    sp.GiaKhuyenMai = null;
                }
            }

            ViewBag.DanhMucHienTai = danhMuc ?? "";
            ViewBag.GiaHienTai = gia ?? "";
            ViewBag.SortHienTai = sort ?? "";
            ViewBag.PageHienTai = pageNumber;
            ViewBag.TotalPages = totalPages;
            ViewBag.TotalItems = totalItems;

            ViewBag.DanhMucList = db.DanhMuc
                .Where(d => d.TrangThai == true)
                .Select(d => new SelectListItem
                {
                    Value = d.MaCode,
                    Text = d.TenDM,
                    Selected = d.MaCode == danhMuc
                }).ToList();

            return View(sanPhams);
        }

        public ActionResult Details(int? id)
        {
            if (id == null) return HttpNotFound();

            var sp = db.SanPham.Find(id);
            if (sp == null) return HttpNotFound();

            decimal giaSauGiam = sp.GiaBan;

            var km = db.KhuyenMai.FirstOrDefault(x =>
                x.MaSP == sp.MaSP &&
                x.TrangThai == true &&
                DateTime.Now >= x.NgayBatDau &&
                DateTime.Now <= x.NgayKetThuc &&
                x.SoLuongApDung > 0
            );

            if (km != null)
            {
                giaSauGiam = sp.GiaBan * (1 - (decimal)km.PhanTramGiam / 100);
                giaSauGiam = Math.Round(giaSauGiam / 1000, 0) * 1000;
            }

            var vm = new SanPhamDetailVM
            {
                MaSP = sp.MaSP,
                TenSP = sp.TenSP,
                GiaBan = sp.GiaBan,
                GiaSauGiam = giaSauGiam,
                SoLuongTon = sp.SoLuongTon,
                MoTa = sp.MoTa,
                HinhAnh = sp.HinhAnh,
                MauSac = sp.MauSac,
                KichCo = sp.KichCo
            };

            var sanPhamLienQuan = db.SanPham
                .Where(x =>
                    x.MaDM == sp.MaDM &&      
                    x.MaSP != sp.MaSP &&      
                    x.TrangThai == true
                )
                .OrderByDescending(x => x.MaSP)
                .Take(3)
                .ToList();

            ViewBag.SanPhamLienQuan = sanPhamLienQuan;

            return View(vm);
        }

        public ActionResult GioiThieu()
        {
            return View();
        }


        [HttpGet]
        public ActionResult DangNhap()
        {
            return View();
        }

        [HttpPost]
        [ValidateAntiForgeryToken]
        public ActionResult DangNhap(string Email, string Matkhau)
        {
            var user = db.NguoiDung.FirstOrDefault(u => u.Email == Email && u.MatKhau == Matkhau);
            var adminAccount = db.NguoiDung.FirstOrDefault(u =>
                (u.Email == Email) &&
                u.MatKhau == Matkhau &&
                u.VaiTro == "admin");

            if (adminAccount != null)
            {
                Session["Admin"] = adminAccount;
                return RedirectToAction("Dashboard", "Admin");
            }
            if (user != null)
            {
                Session["User"] = user;

                return RedirectToAction("Index", "Home");
            }

            ViewBag.Error = "Sai tài khoản hoặc mật khẩu";
            return View();
        }

        [HttpPost]
        [ValidateAntiForgeryToken]
        public ActionResult DangKy(NguoiDung model)
        {
            if (ModelState.IsValid)
            {
                var check = db.NguoiDung.FirstOrDefault(s => s.Email == model.Email);
                if (check == null)
                {
                    model.TrangThai = true;
                    model.VaiTro = "KhacHang";
                    db.NguoiDung.Add(model);
                    db.SaveChanges();

                    Session["User"] = model;
                    return RedirectToAction("Index", "Home");
                }
                else
                {
                    TempData["Error"] = "Email này đã được đăng ký!";
                }
            }
            return RedirectToAction("Index", "Home");
        }

        public ActionResult DangXuat()
        {
            Session.Remove("User");
            return RedirectToAction("Index", "Home");
        }


        // GET: SanPhams/Create
        public ActionResult Create()
        {
            ViewBag.MaDM = new SelectList(db.DanhMuc, "MaDM", "TenDM");
            return View();
        }

        // POST: SanPhams/Create
        // To protect from overposting attacks, enable the specific properties you want to bind to, for 
        // more details see https://go.microsoft.com/fwlink/?LinkId=317598.
        [HttpPost]
        [ValidateAntiForgeryToken]
        public ActionResult Create([Bind(Include = "MaSP,TenSP,MaDM,GiaBan,SoLuongTon,MoTa,DanhGia,KichCo,MauSac,HinhAnh,TrangThai")] SanPham sanPham)
        {
            if (ModelState.IsValid)
            {
                db.SanPham.Add(sanPham);
                db.SaveChanges();
                return RedirectToAction("Index");
            }

            ViewBag.MaDM = new SelectList(db.DanhMuc, "MaDM", "TenDM", sanPham.MaDM);
            return View(sanPham);
        }

        // GET: SanPhams/Edit/5
        public ActionResult Edit(int? id)
        {
            if (id == null)
            {
                return new HttpStatusCodeResult(HttpStatusCode.BadRequest);
            }
            SanPham sanPham = db.SanPham.Find(id);
            if (sanPham == null)
            {
                return HttpNotFound();
            }
            ViewBag.MaDM = new SelectList(db.DanhMuc, "MaDM", "TenDM", sanPham.MaDM);
            return View(sanPham);
        }

        // POST: SanPhams/Edit/5
        // To protect from overposting attacks, enable the specific properties you want to bind to, for 
        // more details see https://go.microsoft.com/fwlink/?LinkId=317598.
        [HttpPost]
        [ValidateAntiForgeryToken]
        public ActionResult Edit([Bind(Include = "MaSP,TenSP,MaDM,GiaBan,SoLuongTon,MoTa,DanhGia,KichCo,MauSac,HinhAnh,TrangThai")] SanPham sanPham)
        {
            if (ModelState.IsValid)
            {
                db.Entry(sanPham).State = EntityState.Modified;
                db.SaveChanges();
                return RedirectToAction("Index");
            }
            ViewBag.MaDM = new SelectList(db.DanhMuc, "MaDM", "TenDM", sanPham.MaDM);
            return View(sanPham);
        }

        // POST: SanPhams/Delete/5
        [HttpPost, ActionName("Delete")]
        [ValidateAntiForgeryToken]
        public ActionResult DeleteConfirmed(int id)
        {
            SanPham sanPham = db.SanPham.Find(id);
            db.SanPham.Remove(sanPham);
            db.SaveChanges();
            return RedirectToAction("Index");
        }

        public ActionResult Cart()
        {
            var giohang = Session["giohang"] as Dictionary<string, CTGioHang> ?? new Dictionary<string, CTGioHang>();

            var listMaSP = giohang.Values.Select(x => x.MaSP).Distinct().ToList();

            var danhSachSanPham = db.SanPham.Where(sp => listMaSP.Contains(sp.MaSP)).ToList();

            return View(danhSachSanPham);
        }

        [HttpPost]
        public ActionResult AddToCart(
            int MaSP,
            string TenSP,
            decimal DonGia,
            int SoLuong,
            string MauSac,
            string KichCo)
        {
            if (string.IsNullOrEmpty(MauSac) || string.IsNullOrEmpty(KichCo))
            {
                TempData["Error"] = "Vui lòng chọn Màu sắc và Kích cỡ!";
                return RedirectToAction("Details", new { id = MaSP });
            }

            if (SoLuong < 1)
                SoLuong = 1;

            var spDb = db.SanPham.Find(MaSP);
            if (spDb == null)
                return HttpNotFound();

            int tonKho = spDb.SoLuongTon;

            if (tonKho <= 0)
            {
                TempData["Error"] = "Sản phẩm đã hết hàng!";
                return RedirectToAction("Details", new { id = MaSP });
            }

            var giohang = Session["giohang"] as Dictionary<string, CTGioHang>
                          ?? new Dictionary<string, CTGioHang>();

            string key = $"{MaSP}_{MauSac}_{KichCo}";

            if (giohang.ContainsKey(key))
            {
                int tongMoi = giohang[key].SoLuong + SoLuong;

                giohang[key].SoLuong = tongMoi > tonKho ? tonKho : tongMoi;
            }
            else
            {
                giohang[key] = new CTGioHang
                {
                    MaSP = MaSP,
                    TenSP = TenSP,
                    DonGia = DonGia,
                    SoLuong = SoLuong > tonKho ? tonKho : SoLuong,
                    MauSac = MauSac,
                    KichCo = KichCo
                };
            }

            Session["giohang"] = giohang;

            TempData["Success"] = "Đã thêm sản phẩm vào giỏ hàng!";
            return RedirectToAction("Cart");
        }


        [HttpPost]
        public ActionResult CapNhatSoLuong(string key, int? soLuongMoi, string btnAction)
        {
            var giohang = Session["giohang"] as Dictionary<string, CTGioHang>;
            if (giohang == null || !giohang.ContainsKey(key))
                return RedirectToAction("Cart");

            var item = giohang[key];
            var spDb = db.SanPham.Find(item.MaSP);
            if (spDb == null) return RedirectToAction("Cart");

            int tonKho = spDb.SoLuongTon;

            int ketQuaCuoi = item.SoLuong;

            if (!string.IsNullOrEmpty(btnAction))
            {
                if (btnAction == "tang") ketQuaCuoi++;
                else if (btnAction == "giam") ketQuaCuoi--;
            }
            else if (soLuongMoi.HasValue)
            {
                ketQuaCuoi = soLuongMoi.Value;
            }

            if (ketQuaCuoi < 1) ketQuaCuoi = 1;
            if (ketQuaCuoi > tonKho) ketQuaCuoi = tonKho;

            item.SoLuong = ketQuaCuoi;
            Session["giohang"] = giohang;

            return RedirectToAction("Cart");
        }


        [HttpPost]
        public ActionResult XoaSanPham(string key)
        {
            var giohang = Session["giohang"] as Dictionary<string, WebBanGiayMVC.Models.CTGioHang>;
            if (giohang != null && giohang.ContainsKey(key))
            {
                giohang.Remove(key);
            }
            Session["giohang"] = giohang;
            return RedirectToAction("Cart");
        }

        public ActionResult XoaHet()
        {
            Session["giohang"] = null;
            return RedirectToAction("Cart");
        }

        public int GetCartCount()
        {
            var giohang = Session["giohang"] as Dictionary<string, CTGioHang>;
            if (giohang == null) return 0;

            return giohang.Values.Sum(x => x.SoLuong);
        }

        protected override void OnActionExecuting(ActionExecutingContext filterContext)
        {
            var giohang = Session["giohang"] as Dictionary<string, CTGioHang>;
            ViewBag.CartCount = giohang == null ? 0 : giohang.Values.Sum(x => x.SoLuong);

            base.OnActionExecuting(filterContext);
        }

        // GET: DonHangs/Checkout
        public ActionResult Checkout()
        {
            if (Session["User"] == null)
            {
                TempData["Message"] = "Vui lòng đăng nhập để tiến hành thanh toán.";
                return RedirectToAction("Cart", "SanPhams");
            }

            var giohang = Session["giohang"] as Dictionary<string, CTGioHang>;
            if (giohang == null || !giohang.Any())
                return RedirectToAction("Index", "SanPhams");

            var model = new CheckoutVM
            {
                CartItems = giohang.Values.ToList()
            };

            return View(model);
        }

        [HttpPost]
        [ValidateAntiForgeryToken]
        public ActionResult Checkout(CheckoutVM model)
        {
            if (Session["User"] == null)
            {
                TempData["Message"] = "Vui lòng đăng nhập để tiến hành thanh toán.";
                return RedirectToAction("Cart", "SanPhams");
            }

            var giohang = Session["giohang"] as Dictionary<string, CTGioHang>;
            if (giohang == null || !giohang.Any())
            {
                TempData["Message"] = "Giỏ hàng của bạn đang trống.";
                return RedirectToAction("Index", "SanPhams");
            }

            if (string.IsNullOrEmpty(model.DiaChi) || model.DiaChi.Length < 10)
            {
                ModelState.AddModelError("", "Vui lòng chọn đầy đủ Tỉnh/Huyện/Xã.");
                return View(model);
            }

            using (var transaction = db.Database.BeginTransaction())
            {
                try
                {
                    decimal tongTien = giohang.Values.Sum(x => x.DonGia * x.SoLuong);

                    var donHang = new DonHang
                    {
                        NgayDat = DateTime.Now,
                        TenKH = model.HoTen,
                        DienThoai = model.DienThoai,
                        DiaChi = model.DiaChi,
                        TongTien = tongTien,
                        PhuongThucThanhToan = "COD",
                        TrangThai = "Chờ xác nhận"
                    };

                    db.DonHang.Add(donHang);
                    db.SaveChanges();

                    foreach (var item in giohang.Values)
                    {
                        db.ChiTietDonHang.Add(new ChiTietDonHang
                        {
                            MaDH = donHang.MaDH,
                            MaSP = item.MaSP,
                            SoLuong = item.SoLuong,
                            GiaBanLucDat = item.DonGia,
                            MauSac = item.MauSac,
                            KichCo = item.KichCo
                        });

                        var sp = db.SanPham.Find(item.MaSP);
                        if (sp != null)
                        {
                            if (sp.SoLuongTon < item.SoLuong)
                            {
                                throw new Exception($"Sản phẩm {sp.TenSP} không đủ số lượng tồn kho.");
                            }
                            sp.SoLuongTon -= item.SoLuong;
                        }
                    }

                    db.SaveChanges();
                    transaction.Commit();

                    Session["giohang"] = null;

                    return RedirectToAction("ThanhCong", new { id = donHang.MaDH });
                }
                catch (Exception ex)
                {
                    transaction.Rollback();
                    ViewBag.ErrorMessage = "Có lỗi xảy ra: " + ex.Message;
                    return View(model);
                }
            }
        }


        private ActionResult ThanhToanCOD(string hoTen, string dienThoai, string diaChi)
        {
            // Tạo đơn hàng
            var donHang = new DonHang
            {
                TenKH = hoTen,
                DienThoai = dienThoai,
                DiaChi = diaChi,
                TrangThai = "Chờ giao",
                NgayDat = DateTime.Now
            };

            db.DonHang.Add(donHang);
            db.SaveChanges();

            Session["giohang"] = null;

            return RedirectToAction("ThanhCong");
        }

        private ActionResult ThanhToanMoMo(string hoTen, string dienThoai, string diaChi)
        {
            var giohang = Session["giohang"] as Dictionary<string, CTGioHang>;
            if (giohang == null || !giohang.Any())
                return RedirectToAction("Index", "SanPhams");

            decimal tongTien = giohang.Values.Sum(x => x.DonGia * x.SoLuong);

            var donHang = new DonHang
            {
                TenKH = hoTen,
                DienThoai = dienThoai,
                DiaChi = diaChi,
                TongTien = tongTien,
                TrangThai = "Chờ thanh toán",
                PhuongThucThanhToan = "MoMo",
                NgayDat = DateTime.Now
            };

            db.DonHang.Add(donHang);
            db.SaveChanges();

            Session["DonHangMoMo"] = donHang.MaDH;

            return RedirectToAction("MoMoQR");
        }


        public ActionResult MoMoCallback(bool success)
        {
            if (success)
            {
                // cập nhật đơn hàng: Đã thanh toán
                Session["giohang"] = null;
                return RedirectToAction("ThanhCong");
            }

            return RedirectToAction("ThatBai");
        }

        [HttpPost]
        [ValidateAntiForgeryToken]
        public ActionResult XacNhanMoMo()
        {
            if (Session["DonHangMoMo"] == null)
                return RedirectToAction("Index");

            int maDonHang = (int)Session["DonHangMoMo"];
            var donHang = db.DonHang.Find(maDonHang);

            if (donHang != null)
            {
                donHang.TrangThai = "Đã thanh toán";
                db.SaveChanges();
            }

            Session["giohang"] = null;
            Session.Remove("DonHangMoMo");

            return RedirectToAction("Index");
        }


        public ActionResult MoMoQR()
        {
            if (Session["DonHangMoMo"] == null)
                return RedirectToAction("Index");

            return View();
        }


        private ActionResult ThanhToanNganHang(string hoTen, string dienThoai, string diaChi)
        {
            // Redirect giả lập cổng bank
            return RedirectToAction("BankCallback", new { success = true });
        }

        public ActionResult BankCallback(bool success)
        {
            if (success)
            {
                Session["giohang"] = null;
                return RedirectToAction("ThanhCong");
            }

            return RedirectToAction("ThatBai");
        }



        [HttpPost]
        [ValidateAntiForgeryToken]
        public ActionResult XuLyThanhToan(string HoTen, string DienThoai, string DiaChi, string PhuongThuc)
        {
            switch (PhuongThuc)
            {
                case "COD":
                    return ThanhToanCOD(HoTen, DienThoai, DiaChi);

                case "MOMO":
                    return ThanhToanMoMo(HoTen, DienThoai, DiaChi);

                case "BANK":
                    return ThanhToanNganHang(HoTen, DienThoai, DiaChi);
            }

            return RedirectToAction("Checkout");
        }


        public ActionResult ThanhCong()
        {
            return View();
        }

        public ActionResult ThatBai()
        {
            return View();
        }

        private decimal LamTronHangNgan(decimal gia)
        {
            return Math.Round(gia / 1000, 0, MidpointRounding.AwayFromZero) * 1000;
        }

        private decimal TinhGiaSauKhuyenMai(SanPham sp)
        {
            var km = db.KhuyenMai.FirstOrDefault(k =>
                k.MaSP == sp.MaSP &&
                k.TrangThai == true &&
                k.SoLuongApDung > 0 &&
                k.NgayBatDau <= DateTime.Now &&
                k.NgayKetThuc >= DateTime.Now
            );

            if (km == null) return sp.GiaBan;

            decimal giaSauGiam = sp.GiaBan * (100 - km.PhanTramGiam) / 100;

            // 👉 làm tròn hàng ngàn
            giaSauGiam = Math.Round(giaSauGiam / 1000) * 1000;

            return giaSauGiam;
        }


        protected override void Dispose(bool disposing)
        {
            if (disposing)
            {
                db.Dispose();
            }
            base.Dispose(disposing);
        }
    }
}
