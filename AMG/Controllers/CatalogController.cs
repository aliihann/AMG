using Microsoft.AspNetCore.Mvc;

namespace AMG.Controllers
{
    public class CatalogController : Controller
    {
        public readonly MainContext _mainContext;
        private readonly ILogger<HomeController> logger;

        public CatalogController(MainContext mainContext, ILogger<HomeController> logger)
        {
            _mainContext = mainContext;
            this.logger = logger;
        }

        public IActionResult Catalog()
        {
            if (User.Identity.IsAuthenticated)
            {
                var fullName = User.Identity.Name;
                var user = _mainContext.Users.FirstOrDefault(x => x.FullName == fullName);
                ViewBag.FullName = user?.FullName;
            }

            var catalog = _mainContext.Catalogs.OrderByDescending(x => x.Id).ToList();
            return View(catalog);
        }


        //Кнопка для добавления товара в избранное 
        public async Task<IActionResult> FavoriteAdd(int id)
        {
            Favorite result = _mainContext.Favorites.FirstOrDefault(x => x.CatalogId == id && x.UserId == _mainContext.Users.FirstOrDefault(k => k.FullName == User.Identity.Name).Id);

            if (result == null)
            {
                Favorite favorite = new Favorite();
                favorite.CatalogId = _mainContext.Catalogs.Find(id).Id;
                favorite.UserId = _mainContext.Users.FirstOrDefault(x => x.FullName == User.Identity.Name).Id;

                favorite.ModelCar = _mainContext.Catalogs.Find(id).ModelCar;
                favorite.Type = _mainContext.Catalogs.Find(id).Type;
                favorite.Articlе = _mainContext.Catalogs.Find(id).Articlе;

                favorite.Image = _mainContext.Catalogs.Find(id).Image;

                favorite.Description = _mainContext.Catalogs.Find(id).Description;
                favorite.Price = _mainContext.Catalogs.Find(id).Price;
                favorite.Amount = _mainContext.Catalogs.Find(id).Amount;

                _mainContext.Favorites.Add(favorite);
                await _mainContext.SaveChangesAsync();
            }

            return RedirectToAction("Catalog");
        }

        //Метод который отображает страницу Избранное 
        public IActionResult Favorite()
        {
            var fullName = User.Identity.Name;
            var user = _mainContext.Users.FirstOrDefault(x => x.FullName == fullName);
            ViewBag.FullName = user?.FullName;

            var Id = _mainContext.Users.FirstOrDefault(x => x.FullName == User.Identity.Name).Id;
            return View(_mainContext.Favorites.Where(x => x.UserId == Id).ToList());
        }
    }
}
