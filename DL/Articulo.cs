using System;
using System.Collections.Generic;

namespace DL;

public partial class Articulo
{
    public int IdArticulo { get; set; }

    public string Nombre { get; set; } = null!;

    public string? Descripcion { get; set; }

    public decimal Precio { get; set; }

    public int IdMoneda { get; set; }

    public DateOnly? FechaRegistro { get; set; }

    public byte[]? Imagen { get; set; }

    public virtual Monedum IdMonedaNavigation { get; set; } = null!;
}
