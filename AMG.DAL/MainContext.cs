using AMG.DAL.Model;
using Microsoft.EntityFrameworkCore;

namespace AMG.DAL
{
    public class MainContext : DbContext 
    {
        public DbSet<User> Users { get; set; }
        public DbSet<Catalog> Catalogs { get; set; }
        public DbSet<Favorite> Favorites { get; set; }

        public MainContext(DbContextOptions<MainContext> options) : base(options)
        {
            //Database.EnsureDeleted();
            Database.EnsureCreated();
        }

        protected override void OnConfiguring(DbContextOptionsBuilder optionsBuilder)
        {
            base.OnConfiguring(optionsBuilder);
        }

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            base.OnModelCreating(modelBuilder);
            modelBuilder.Entity<User>().HasData(new List<User>()
            {
                new() {Id = 1, FullName = "Алихан", Email = "alihan@mail.ru", Phone = "777", Password = "ali1", DoublePassword = "ali1", Role = Role.Администратор.ToString(), Policy = true }
            });

        }       
    }
}
