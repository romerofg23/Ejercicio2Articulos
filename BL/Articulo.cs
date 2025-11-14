namespace BL
{
    public class Articulo
    {
        private readonly DL.Ejercicio2ArticuloContext _context;

        //API KEY = f3aa9ffeb480f62661f48ae404bec94d
        public Articulo(DL.Ejercicio2ArticuloContext context)
        {
            _context = context;
        }

        public ML.Result GetAll()
        {
            ML.Result result = new ML.Result();

            try
            {
                var query = (from articuloDB in _context.Articulos
                             join monedaDB in _context.Moneda
                                on articuloDB.IdMoneda equals monedaDB.IdMoneda
                             select new
                             {
                                 articuloDB.IdArticulo,
                                 articuloDB.Nombre,
                                 articuloDB.Descripcion,
                                 articuloDB.Precio,
                                 articuloDB.FechaRegistro,
                                 articuloDB.Imagen,
                                 articuloDB.IdMoneda,
                                 MonedaNombre = monedaDB.Nombre,
                                 MonedaCodigo = monedaDB.CodigoIso,
                                 MonedaSimbolo = monedaDB.Simbolo
                             }).ToList();

                if (query.Count > 0)
                {
                    result.Objects = new List<object>();

                    foreach (var row in query)
                    {
                        ML.Articulo articulo = new ML.Articulo();

                        articulo.IdArticulo = row.IdArticulo;
                        articulo.Nombre = row.Nombre;
                        articulo.Descripcion = row.Descripcion;
                        articulo.Precio = row.Precio;
                        //articulo.FechaRegistro = row.FechaRegistro != null ? Convert.ToDateTime(row.FechaRegistro) : (DateTime?)null;
                        articulo.FechaRegistro = row.FechaRegistro.HasValue ? row.FechaRegistro.Value.ToDateTime(TimeOnly.MinValue) : (DateTime?)null;

                        articulo.Imagen = row.Imagen;

                        articulo.Moneda = new ML.Moneda();
                        articulo.Moneda.IdMoneda = row.IdMoneda;
                        articulo.Moneda.Nombre = row.MonedaNombre;
                        articulo.Moneda.CodigoIso = row.MonedaCodigo;
                        articulo.Moneda.Simbolo = row.MonedaSimbolo;

                        result.Objects.Add(articulo);
                    }

                    result.Correct = true;
                }
                else
                {
                    result.Correct = false;
                    result.ErrorMessage = "No se encontraron registros en Artículo.";
                }
            }
            catch (Exception ex)
            {
                result.Correct = false;
                result.ErrorMessage = ex.Message;
                result.Ex = ex;
            }

            return result;
        }
        public ML.Result GetById(int idArticulo)
        {
            ML.Result result = new ML.Result();

            try
            {
                var row = (from articuloDB in _context.Articulos
                           join monedaDB in _context.Moneda
                                on articuloDB.IdMoneda equals monedaDB.IdMoneda
                           where articuloDB.IdArticulo == idArticulo
                           select new
                           {
                               articuloDB.IdArticulo,
                               articuloDB.Nombre,
                               articuloDB.Descripcion,
                               articuloDB.Precio,
                               articuloDB.FechaRegistro,
                               articuloDB.Imagen,
                               articuloDB.IdMoneda,
                               MonedaNombre = monedaDB.Nombre,
                               MonedaCodigo = monedaDB.CodigoIso,
                               MonedaSimbolo = monedaDB.Simbolo
                           }).FirstOrDefault();

                if (row != null)
                {
                    ML.Articulo articulo = new ML.Articulo();

                    articulo.IdArticulo = row.IdArticulo;
                    articulo.Nombre = row.Nombre;
                    articulo.Descripcion = row.Descripcion;
                    articulo.Precio = row.Precio;
                    articulo.FechaRegistro = row.FechaRegistro.HasValue ? row.FechaRegistro.Value.ToDateTime(TimeOnly.MinValue) : (DateTime?)null;
                    articulo.Imagen = row.Imagen;

                    articulo.Moneda = new ML.Moneda();
                    articulo.Moneda.IdMoneda = row.IdMoneda;
                    articulo.Moneda.Nombre = row.MonedaNombre;
                    articulo.Moneda.CodigoIso = row.MonedaCodigo;
                    articulo.Moneda.Simbolo = row.MonedaSimbolo;

                    result.Object = articulo;
                    result.Correct = true;
                }
                else
                {
                    result.Correct = false;
                    result.ErrorMessage = "No se encontró el artículo solicitado.";
                }
            }
            catch (Exception ex)
            {
                result.Correct = false;
                result.ErrorMessage = ex.Message;
                result.Ex = ex;
            }

            return result;
        }
        public ML.Result Add(ML.Articulo articulo)
        {
            ML.Result result = new ML.Result();

            try
            {
                DL.Articulo articuloDL = new DL.Articulo();

                articuloDL.Nombre = articulo.Nombre;
                articuloDL.Descripcion = articulo.Descripcion;
                articuloDL.Precio = articulo.Precio;
                articuloDL.IdMoneda = articulo.Moneda.IdMoneda;
                articuloDL.Imagen = articulo.Imagen;
                articuloDL.FechaRegistro = DateOnly.FromDateTime(DateTime.Now);

                _context.Articulos.Add(articuloDL);

                int rows = _context.SaveChanges();

                result.Correct = rows > 0;
                if (!result.Correct)
                    result.ErrorMessage = "No se pudo insertar el artículo.";
            }
            catch (Exception ex)
            {
                result.Correct = false;
                result.ErrorMessage = ex.Message;
                result.Ex = ex;
            }

            return result;
        }
        public ML.Result Update(ML.Articulo articulo)
        {
            ML.Result result = new ML.Result();

            try
            {
                var articuloEncontrado = (from articuloDB in _context.Articulos
                                         where articuloDB.IdArticulo == articulo.IdArticulo
                                         select articuloDB).FirstOrDefault();

                if (articuloEncontrado != null)
                {
                    articuloEncontrado.Nombre = articulo.Nombre;
                    articuloEncontrado.Descripcion = articulo.Descripcion;
                    articuloEncontrado.Precio = articulo.Precio;
                    articuloEncontrado.IdMoneda = articulo.Moneda.IdMoneda;
                    articuloEncontrado.Imagen = articulo.Imagen;
                    articuloEncontrado.FechaRegistro = DateOnly.FromDateTime(DateTime.Now);

                    int filasAfectadas = _context.SaveChanges();

                    if(filasAfectadas > 0)
                    {
                        result.Correct = true;
                    }
                    else
                    {
                        result.Correct = false;
                        result.ErrorMessage = "No se pudo actualizar el artículo.";
                    }
                }
                else
                {
                    result.Correct = false;
                    result.ErrorMessage = "No se encontró el artículo solicitado.";
                }
            }
            catch (Exception ex)
            {
                result.Correct = false;
                result.ErrorMessage = ex.Message;
                result.Ex = ex;
            }

            return result;
        }
        public ML.Result Delete(int IdArticulo)
        {
            ML.Result result = new ML.Result();

            try
            {
                var articuloEncontrado = (from articuloDB in _context.Articulos
                                          where articuloDB.IdArticulo == IdArticulo
                                          select articuloDB).FirstOrDefault();

                if (articuloEncontrado != null)
                {
                    _context.Articulos.Remove(articuloEncontrado);

                    int filasAfectadas = _context.SaveChanges();


                    if (filasAfectadas > 0)
                    {
                        result.Correct = true;
                    }
                    else
                    {
                        result.Correct = false;
                        result.ErrorMessage = "No se pudo eliminar el artículo.";
                    }

                }
                else
                {
                    result.Correct = false;
                    result.ErrorMessage = "No se encontró el artículo solicitado.";
                }
            }
            catch (Exception ex)
            {
                result.Correct = false;
                result.ErrorMessage = ex.Message;
                result.Ex = ex;
            }

            return result;
        }
    }
}
