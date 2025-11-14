using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace ML
{
    public class Pais
    {
        public int IdPais { get; set; }
        public string? Nombre { get; set; }
        public string CodigoIso { get; set; }
        public ML.Moneda? Moneda { get; set; }
    }
}
