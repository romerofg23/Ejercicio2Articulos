using System;
using System.Collections.Generic;

namespace DL;

public partial class Monedum
{
    public int IdMoneda { get; set; }

    public string CodigoIso { get; set; } = null!;

    public string Nombre { get; set; } = null!;

    public string? Simbolo { get; set; }

    public virtual ICollection<Articulo> Articulos { get; set; } = new List<Articulo>();

    public virtual ICollection<Pai> Pais { get; set; } = new List<Pai>();
}
