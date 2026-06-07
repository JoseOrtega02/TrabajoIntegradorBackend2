using Data.Entities;

namespace Data.Seed;

public static class DbSeeder
{
    public static void Seed(AppDbContext db)
    {
        if (db.Productos.Any())
        {
            return;
        }

        db.Productos.AddRange(
            new Producto
            {
                Nombre = "Auriculares Pro",
                Descripcion = "Cancelación activa y estuche rígido incluido.",
                Precio = 18999.99m
            },
            new Producto
            {
                Nombre = "Teclado Mecánico",
                Descripcion = "Switches lineales, layout 75%, RGB apagable.",
                Precio = 12450m
            },
            new Producto
            {
                Nombre = "Monitor 27\"",
                Descripcion = "144Hz, panel IPS, marco fino brutalista.",
                Precio = 349999m
            },
            new Producto
            {
                Nombre = "Silla Ergo",
                Descripcion = "Soporte lumbar ajustable para sesiones largas.",
                Precio = 215000m
            },
            new Producto
            {
                Nombre = "Webcam 4K",
                Descripcion = "Autofoco, tapa física y micrófono dual.",
                Precio = 87999m
            },
            new Producto
            {
                Nombre = "Hub USB-C",
                Descripcion = "7 puertos, alimentación PD 100W.",
                Precio = 45999m
            });

        db.SaveChanges();
    }
}
