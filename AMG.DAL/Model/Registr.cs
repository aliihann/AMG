using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace AMG.DAL.Model
{
    public class Registr
    {
        [Required(ErrorMessage = "Не указано имя")]
        [StringLength(50, MinimumLength = 3, ErrorMessage = "Длина строки должна быть от 3 до 50 символов")]
        public string FullName { get; set; }

        [Required(ErrorMessage = "Не указано Почта")]
        [StringLength(50, MinimumLength = 3, ErrorMessage = "Длина строки должна быть от 3 до 50 символов")]
        public string Email { get; set; }

        [StringLength(11, MinimumLength = 3, ErrorMessage = "Длина строки должна быть от 3 до 11 символов")]
        [Required(ErrorMessage = "Не указана номер телефона")]
        public string Number { get; set; }


        [StringLength(50, MinimumLength = 3, ErrorMessage = "Длина строки должна быть от 3 до 50 символов")]
        [Required(ErrorMessage = "Не указана пароль")]
        public string Password { get; set; }

        [StringLength(50, MinimumLength = 3, ErrorMessage = "Длина строки должна быть от 3 до 50 символов")]
        [Required(ErrorMessage = "Не совпадает пароль")]
        public string DoublePassword { get; set; }

        //политиака и конфенденциальность
        public bool Policy { get; set; }


        [StringLength(50, MinimumLength = 0, ErrorMessage = "Длина строки должна быть от 3 до 50 символов")]
        [Required(ErrorMessage = "Не указан пароль")]
        public string Role { get; set; }
    }
}
