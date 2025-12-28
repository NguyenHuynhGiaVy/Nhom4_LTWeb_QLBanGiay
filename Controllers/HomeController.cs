using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.Mvc;
using WebBanGiayMVC.Models;

namespace WebBanGiayMVC.Controllers
{
    public class HomeController : Controller
    {
        QLBanGiayEntities db = new QLBanGiayEntities();
        public ActionResult Index()
        {
            var sanPhams = db.SanPham.ToList();
            return View(sanPhams);
        }
    }
}