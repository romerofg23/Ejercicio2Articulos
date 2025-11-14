using System;
using System.Collections.Generic;

namespace DL;

public partial class Pai
{
    public int IdPais { get; set; }

    public string Nombre { get; set; } = null!;

    public string CodigoIso { get; set; } = null!;

    public int IdMoneda { get; set; }

    public virtual Monedum IdMonedaNavigation { get; set; } = null!;
}
