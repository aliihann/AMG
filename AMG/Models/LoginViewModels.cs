using System.ComponentModel.DataAnnotations;
using Microsoft.AspNetCore.Mvc;

namespace AMG.Models
{
    public class LoginViewModels
    {
        [Remote(action: "CheckEmail", controller: "Account", ErrorMessage = "Email уже используется")]
        [StringLength(100, MinimumLength = 3, ErrorMessage = "минимум 3 до 100 символов")]
        [RegularExpression(@"[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,4}", ErrorMessage = "Некорректный адрес")]
        [EmailAddress(ErrorMessage = "Некорректный адрес электронной почты")]
        public string Email { get; set; }

        [Required(ErrorMessage = "Не указан пароль")]
        [StringLength(100, MinimumLength = 3, ErrorMessage = "минимум 3 до 100 символов")]
        public string Password { get; set; }
    }
}
