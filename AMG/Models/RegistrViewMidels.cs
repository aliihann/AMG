using System.ComponentModel.DataAnnotations;
using Microsoft.AspNetCore.Mvc;

namespace AMG.Models
{
    public class RegistrViewMidels
    {
        [Required(ErrorMessage = "Не указано имя")]
        [StringLength(100, MinimumLength = 3, ErrorMessage = "минимум 3 до 100 символов")]
        [RegularExpression(@"^[a-zA-Zа-яА-Я]+$", ErrorMessage = "Некорректное имя")]
        public string FullName { get; set; }

        [Remote(action: "CheckEmail", controller: "Account", ErrorMessage = "Email уже используется")]
        [StringLength(100, MinimumLength = 3, ErrorMessage = "минимум 3 до 100 символов")]
        [RegularExpression(@"[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,4}", ErrorMessage = "Некорректный адрес")]
        [EmailAddress(ErrorMessage = "Некорректный адрес электронной почты")]
        public string Email { get; set; }

        [Required(ErrorMessage = "Не указан пароль")]
        [StringLength(100, MinimumLength = 3, ErrorMessage = "минимум 3 до 100 символов")]
        public string Phone { get; set; }

        [Required(ErrorMessage = "Не указан пароль")]
        [StringLength(100, MinimumLength = 3, ErrorMessage = "минимум 3 до 100 символов")]
        public string Password { get; set; }


        public bool Policy { get; set; }


        [StringLength(100, MinimumLength = 3, ErrorMessage = "минимум 3 до 100 символов")]
        [Compare("Password", ErrorMessage = "Пароли не совпадают")]
        public string DoublePassword { get; set; }

        [StringLength(100, MinimumLength = 0, ErrorMessage = "минимум 3 до 100 символов")]
        [Required(ErrorMessage = "Не указан пароль")]
        public string Role { get; set; }


    }
}
