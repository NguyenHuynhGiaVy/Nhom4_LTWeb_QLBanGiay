using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace WebBanGiayMVC.Models
{
    public class CheckoutVM
    {
        public string HoTen { get; set; }
        public string DienThoai { get; set; }
        public string DiaChi { get; set; }

        public List<CTGioHang> CartItems { get; set; } = new List<CTGioHang>();

        public decimal TongTien =>
            CartItems.Sum(x => x.DonGia * x.SoLuong);
    }
}