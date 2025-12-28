using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.Linq;
using System.Web;

namespace WebBanGiayMVC.Models
{
    public class AdminDashboardVM
    {
        [Key]
        public int TotalProducts { get; set; }
        public int TotalOrders { get; set; }
        public decimal TotalRevenue { get; set; }
        public int LowStockProducts { get; set; }

        // === BIỂU ĐỒ DOANH THU ===
        public List<string> RevenueLabels { get; set; }
        public List<decimal> RevenueValues { get; set; }
    }
}