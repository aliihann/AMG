using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace AMG.DAL.Model
{
    public class Catalog
    {
        public int Id { get; set; }

        public string ModelCar {  get; set; }
        public string Type { get; set; }
        public int Articlе {  get; set; }

        public byte [] Image { get; set; }

        public string Description { get; set; }

        public int Price { get; set; }
        public int Amount { get; set; }
    }
}
