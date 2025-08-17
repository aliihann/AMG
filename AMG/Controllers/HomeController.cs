using System.Diagnostics;
using AMG.DAL;
using AMG.Models;
using Microsoft.AspNetCore.Mvc;

namespace AMG.Controllers
{
    public class HomeController : Controller
    {
        private readonly ILogger<HomeController> _logger;
        private readonly MainContext _mainContext;

        public HomeController(ILogger<HomeController> logger, MainContext mainContext)
        {
            _logger = logger;
            _mainContext = mainContext;
        }

        public IActionResult Index()
        {
            if (User.Identity.IsAuthenticated)
            {
                var fullName = User.Identity.Name;
                var user = _mainContext.Users.FirstOrDefault(x => x.FullName == fullName);
                ViewBag.FullName = user?.FullName;
            }
            return View();
        }

        public IActionResult Contacts()
        {
            if (User.Identity.IsAuthenticated)
            {
                var fullName = User.Identity.Name;
                var user = _mainContext.Users.FirstOrDefault(x => x.FullName == fullName);
                ViewBag.FullName = user?.FullName;
            }
            return View();
        }

        public IActionResult About()
        {
            if (User.Identity.IsAuthenticated)
            {
                var fullName = User.Identity.Name;
                var user = _mainContext.Users.FirstOrDefault(x => x.FullName == fullName);
                ViewBag.FullName = user?.FullName;
            }
            return View();
        }

        public IActionResult Privacy()
        {
            return View();
        }

        [ResponseCache(Duration = 0, Location = ResponseCacheLocation.None, NoStore = true)]
        public IActionResult Error()
        {
            return View(new ErrorViewModel { RequestId = Activity.Current?.Id ?? HttpContext.TraceIdentifier });
        }
    }
}
