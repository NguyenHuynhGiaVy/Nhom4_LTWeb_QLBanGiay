using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations.Schema;
using System.Linq;

namespace WebBanGiayMVC.Models
{
    public partial class SanPham
    {
        public List<string> MauSacList =>
        string.IsNullOrWhiteSpace(MauSac)
            ? new List<string>()
            : MauSac.Split(',')
                    .Select(m => m.Trim())
                    .ToList();

        public List<string> DanhSachList =>
            string.IsNullOrWhiteSpace(KichCo)
                ? new List<string>()
                : KichCo.Split(',')
                        .Select(s => s.Trim())
                        .ToList();
        [NotMapped]
        public decimal? GiaKhuyenMai { get; set; }
    }
}
