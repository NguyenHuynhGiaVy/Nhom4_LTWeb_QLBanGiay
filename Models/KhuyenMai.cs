using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace WebBanGiayMVC.Models
{
    public partial class KhuyenMai
    {
        public int MaKM { get; set; }
        public string TenKM { get; set; }

        public int MaSP { get; set; }
        public virtual SanPham SanPham { get; set; }

        public int PhanTramGiam { get; set; }
        public Nullable<int> SoLuongApDung { get; set; }

        public DateTime NgayBatDau { get; set; }
        public DateTime NgayKetThuc { get; set; }

        public string MoTa { get; set; }
        public bool TrangThai { get; set; }
    }


}