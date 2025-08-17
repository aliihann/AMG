using System;
using System.Collections.Generic;
using System.Linq;
using System.Security.Claims;
using System.Text;
using System.Threading.Tasks;

namespace AMG.DAL.Model
{
    public class User
    {
        public int Id { get; set; }

        public string FullName { get; set; }
        public string Email { get; set; }    
        public string Phone { get; set; }

        public string Password { get; set; }
        public string DoublePassword { get; set; }
        public string Role { get; set; }

        public bool Policy {  get; set; }

        //Доп поля
        public int UserNumberOrder { get; set; }
        public int UserNumMessage { get; set; }

        public int BuyIdProduct { get; set; }
    }
}
