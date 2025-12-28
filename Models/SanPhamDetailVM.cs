using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace WebBanGiayMVC.Models.ViewModels
{
    public class SanPhamDetailVM
    {
        public int MaSP { get; set; }
        public string TenSP { get; set; }
        public decimal GiaBan { get; set; }
        public decimal GiaSauGiam { get; set; }
        public int SoLuongTon { get; set; }
        public string MoTa {  get; set; }
        public string HinhAnh { get; set; }

        public string MauSac { get; set; }
        public string KichCo { get; set; }

        public List<string> DanhSachMauSac =>
            string.IsNullOrWhiteSpace(MauSac)
                ? new List<string>()
                : MauSac.Split(',').Select(x => x.Trim()).ToList();

        public List<string> DanhSachKichCo =>
            string.IsNullOrWhiteSpace(KichCo)
                ? new List<string>()
                : KichCo.Split(',').Select(x => x.Trim()).ToList();
    }
}