using System.Security.Claims;
using AMG.DAL;
using AMG.DAL.Model;
using AMG.Models;
using Microsoft.AspNetCore.Authentication;
using Microsoft.AspNetCore.Authentication.Cookies;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace AMG.Controllers
{
    public class AccountController : Controller
    {
        public readonly MainContext _mainContext;

        public AccountController(MainContext mainContext)
        {
            _mainContext = mainContext;
        }

        public int UserId { get; set; }

        [HttpGet]
        public IActionResult Input()
        {
            return View();
        }

        [HttpPost]
        [ValidateAntiForgeryToken]
        public async Task<IActionResult> Input(LoginViewModels models)
        {
            User user = await _mainContext.Users.FirstOrDefaultAsync(u => u.Email == models.Email && u.Password == models.Password);
            if (user != null)
            {
                await Authenticate(user); // аутентификация
                return RedirectToAction("Index", "Home");
            }
            else
                ModelState.AddModelError("", "Ошибка в логине или пароль");

            return View(models);
        }

        [HttpGet]
        public IActionResult Registr()
        {
            return View();
        }

        [HttpPost]
        public async Task<IActionResult> Registr([FromForm] RegistrViewMidels models)
        {
            User user = await _mainContext.Users.FirstOrDefaultAsync(x => x.Email == models.Email);
            if (user == null)
            {
                user = new User
                {
                    FullName = models.FullName,
                    Phone = models.Phone,
                    Email = models.Email,
                    Password = models.Password,
                    DoublePassword = "Потом исправлю",
                };
                user.Policy = true;
                user.Role = Role.Пользователь.ToString();
                user.UserNumberOrder = 0;

                _mainContext.Users.Add(user);
                await _mainContext.SaveChangesAsync();
                Content(User.Identity.Name);


                await Authenticate(user); // аутентификация

                return RedirectToAction("Index", "Home");
            }
            else
                ModelState.AddModelError("", "Такой аккаунт уже существует!");

            return View();
        }

        //Авторизация
        public async Task<IActionResult> Account()
        {
            _mainContext.Users.UpdateRange();
            User UserAccount = _mainContext.Users.FirstOrDefault(x => x.FullName == User.Identity.Name);
            if (User.Identity.IsAuthenticated)
            {
                var fullName = User.Identity.Name;
                var user = _mainContext.Users.FirstOrDefault(x => x.FullName == fullName);
                ViewBag.FullName = user?.FullName;
            }
            return View(UserAccount);
        }


        //Личный кабинет
        public IActionResult PersonalAccount()
        {
            if (User.Identity.IsAuthenticated)
            {
                var fullName = User.Identity.Name;
                var user = _mainContext.Users.FirstOrDefault(x => x.FullName == fullName);
                ViewBag.FullName = user?.FullName;
            }
            return View();
        }

        public IActionResult MyOrders()
        {
            if (User.Identity.IsAuthenticated)
            {
                var fullName = User.Identity.Name;
                var user = _mainContext.Users.FirstOrDefault(x => x.FullName == fullName);
                ViewBag.FullName = user?.FullName;
            }
            return View();
        }


        //Выход из аккаунта
        public async Task<IActionResult> LogOut()
        {
            await HttpContext.SignOutAsync(CookieAuthenticationDefaults.AuthenticationScheme);
            return RedirectToAction("Index", "Home");
        }

        private async Task Authenticate(User user)
        {
            // создаем один claim
            var claims = new List<Claim>
            {
                new Claim(ClaimsIdentity.DefaultNameClaimType, user.FullName),
                new Claim(ClaimsIdentity.DefaultRoleClaimType, user.Role)
            };
            UserId = user.Id;
            // создаем объект ClaimsIdentity
            ClaimsIdentity id = new ClaimsIdentity(claims, "ApplicationCookie", ClaimsIdentity.DefaultNameClaimType,
                ClaimsIdentity.DefaultRoleClaimType);
            // установка аутентификационных куки
            await HttpContext.SignInAsync(CookieAuthenticationDefaults.AuthenticationScheme, new ClaimsPrincipal(id));
        }
    }
}
