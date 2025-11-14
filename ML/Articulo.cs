using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace ML
{
    public class Articulo
    {
        public int IdArticulo { get; set; }
        public string? Nombre { get; set; }
        public string? Descripcion { get; set; }
        public decimal Precio { get; set; }
        public ML.Moneda? Moneda { get; set; }
        public DateTime? FechaRegistro { get; set; }
        public byte[]? Imagen { get; set; }
    }
}
