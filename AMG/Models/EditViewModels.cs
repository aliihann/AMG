using System.ComponentModel.DataAnnotations;
using Microsoft.AspNetCore.Mvc;

namespace AMG.Models
{
    public class EditViewModels
    {
        public int Id { get; set; }

        [Required(ErrorMessage = "Укажите машину")]
        [StringLength(50, MinimumLength = 1, ErrorMessage = "минимум 1 до 50 символов")]
        [RegularExpression(@"^[a-zA-Zа-яА-Я]+$", ErrorMessage = "Некорректное название")]
        public string ModelCar { get; set; }

        [Required(ErrorMessage = "Укажите тип")]
        [StringLength(50, MinimumLength = 1, ErrorMessage = "минимум 1 до 50 символов")]
        [RegularExpression(@"^[a-zA-Zа-яА-Я]+$", ErrorMessage = "Некорректное название")]
        public string Type { get; set; }

        [Range(0, 10000000, ErrorMessage = "Укажите артикуль")]
        [Remote(action: "СрeckArticle", controller: "Account", ErrorMessage = "Такой артикуль уже есть")]
        public int Article { get; set; }

        [Required(ErrorMessage = "Выберите картинку")]
        public IFormFile Image { get; set; }

        [Required(ErrorMessage = "Укажите описание")]
        [StringLength(50, MinimumLength = 1, ErrorMessage = "минимум 1 до 50 символов")]
        [RegularExpression(@"^[a-zA-Zа-яА-Я]+$", ErrorMessage = "Некорректное название")]
        public string Description { get; set; }

        [Range(0, 10000000, ErrorMessage = "Используйте цену до 10м.")]
        public int Price { get; set; }

        [Range(0, 100000, ErrorMessage = "Используйте количество2 до 100т.")]
        public int Amount { get; set; }
    }
}
