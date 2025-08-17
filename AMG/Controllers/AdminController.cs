using System.Collections.Generic;
using AMG.DAL;
using AMG.Models;
using Microsoft.AspNetCore.Mvc;
using static System.Net.Mime.MediaTypeNames;

namespace AMG.Controllers
{
    public class AdminController : Controller
    {
        public readonly MainContext _mainContext;
        private readonly ILogger<HomeController> logger;

        public AdminController(MainContext mainContext, ILogger<HomeController> logger)
        {
            _mainContext = mainContext;
            this.logger = logger;
        }

        public IActionResult AdminPanel()
        {
            _mainContext.Users.UpdateRange();
            User UserAccount = _mainContext.Users.FirstOrDefault(x => x.FullName == User.Identity.Name);
            if (UserAccount.Role == "Администратор")
            {
                if (User.Identity.IsAuthenticated)
                {
                    var fullName = User.Identity.Name;
                    var user = _mainContext.Users.FirstOrDefault(x => x.FullName == fullName);
                    ViewBag.FullName = user?.FullName;
                }
                return View(UserAccount);
            }

            return View(UserAccount);
        }



        //Проверка на фотку
        [AcceptVerbs("Get", "Post")]
        public IActionResult СрeckArticle(CatalogViewModels models)
        {
            if (models.Article.ToString() == _mainContext.Catalogs.Any(x => x.Articlе == models.Article).ToString())
            {
                ModelState.AddModelError("", "Такой артикуль уже используется");
            }
            else if (models.Image.FileName.Contains("png") == false && models.Image.FileName.Contains("jpg") == false && models.Image.FileName.Contains("jpeg") == false)
            {
                ModelState.AddModelError("", "Выберите картинку (.png, .jpg, .jpeg)");
            }
            return Json(false);
        }



        //Добавление товара
        public IActionResult Create()
        {
            return View();
        }

        [HttpPost]
        public async Task<IActionResult> Create(CatalogViewModels models)
        {
            //Весь списко товаров {catalog}
            var catalog = _mainContext.Catalogs.OrderBy(x => x.Id);

            //Если проверка прошла идет добавление
            if (_mainContext.Catalogs.Any(x => x.Articlе == models.Article))
            {
                ModelState.AddModelError("", "Такой товар существует!");
            }
            else
            {
                Catalog catalogCreate = new Catalog
                {
                    ModelCar = models.ModelCar,
                    Type = models.Type,
                    Articlе = models.Article,
                    Description = models.Description,
                    Price = models.Price,
                    Amount = 1,

                };

                byte[] imageData = null;
                // считываем переданный файл в массив байтов
                using (var binaryReader = new BinaryReader(models.Image.OpenReadStream()))
                {
                    imageData = binaryReader.ReadBytes((int)models.Image.Length);
                }
                catalogCreate.Image = imageData;

                _mainContext.Catalogs.Add(catalogCreate);
                await _mainContext.SaveChangesAsync();

                return RedirectToAction("Catalog", "Catalog");
            }
            return View();
        }


        //Редактирование товара
        public async Task<IActionResult> Edit(int? id)
        {
            CatalogViewModels catalogViewModels = new CatalogViewModels();
            if (id != null)
            {
                Catalog catalog = await _mainContext.Catalogs.FindAsync(id);
                if (catalog != null)
                {
                    EditViewModels models = new EditViewModels();
                    models.ModelCar = catalog.ModelCar;
                    models.Type = catalog.Type;
                    models.Article = catalog.Articlе;
                    models.Description = catalog.Description;
                    models.Price = catalog.Price;
                    models.Amount = catalog.Amount;

                    models.Image = catalogViewModels.Image;
                    return View(models);
                }
            }
            else
                return RedirectToAction("Error");
            return View();
        }

        [HttpPost]
        public async Task<IActionResult> Edit(EditViewModels models)
        {
            Catalog catalog = _mainContext.Catalogs.Find(models.Id);

            byte[] img = null;

            if (models.Image != null)
            {
                if (models.ModelCar == null || models.Description == null || models.Amount == null || models.Price == null)
                {
                    ModelState.AddModelError("", "Не оствыляйте пустые поля!");
                    return View();
                }
                if (models.Image == null)
                {
                    ModelState.AddModelError("", "Выберите картинку (.png, .jpg, .jpeg)");
                }
                else if (models.Image.FileName.Contains("png") == false && models.Image.FileName.Contains("jpg") == false && models.Image.FileName.Contains("jpeg") == false)
                {
                    ModelState.AddModelError("", "Выберите картинку (.png, .jpg, .jpeg)");
                }
                else
                {
                    using (var binaryReader = new BinaryReader(models.Image.OpenReadStream()))
                    {
                        catalog.Image = binaryReader.ReadBytes((int)models.Image.Length);
                    }
                    catalog.ModelCar = models.ModelCar;
                    catalog.Type = models.Type;
                    catalog.Articlе = models.Article;

                    catalog.Description = models.Description;
                    catalog.Price = models.Price;
                    catalog.Amount = models.Amount;

                    _mainContext.Catalogs.Update(catalog);
                    await _mainContext.SaveChangesAsync();
                    return RedirectToAction("Catalog", "Catalog");
                }
            }
            //ИНАЧЕ ЕСЛИ ФОТКИ НЕТ
            else
            {
                catalog.Image = catalog.Image;
                catalog.ModelCar = models.ModelCar;
                catalog.Type = models.Type;
                catalog.Articlе = models.Article;

                catalog.Description = models.Description;
                catalog.Price = models.Price;
                catalog.Amount = models.Amount;

                _mainContext.Catalogs.Update(catalog);
                await _mainContext.SaveChangesAsync();
                return RedirectToAction("Catalog", "Catalog");
            }
            _mainContext.Catalogs.Update(catalog);
            await _mainContext.SaveChangesAsync();
            return RedirectToAction("Catalog", "Catalog");
        }

        public IActionResult ProductsManagment()
        {
            if (User.Identity.IsAuthenticated)
            {
                var fullName = User.Identity.Name;
                var user = _mainContext.Users.FirstOrDefault(x => x.FullName == fullName);
                ViewBag.FullName = user?.FullName;
            }
            return View();
        }
    }
}
