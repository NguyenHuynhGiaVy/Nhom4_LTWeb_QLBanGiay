using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace WebBanGiayMVC.Models
{
    public class CTGioHang
    {
        public int MaSP {  get; set; }
        public string TenSP {  get; set; }
        public int SoLuong { get; set; }
        public decimal DonGia { get; set; }
        public string MauSac { get; set; }
        public string KichCo { get; set; }
    }
}