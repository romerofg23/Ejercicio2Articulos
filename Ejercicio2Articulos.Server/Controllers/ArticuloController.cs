using Microsoft.AspNetCore.Mvc;

// For more information on enabling Web API for empty projects, visit https://go.microsoft.com/fwlink/?LinkID=397860

namespace Ejercicio2Articulos.Server.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class ArticuloController : ControllerBase
    {
        private readonly BL.Articulo _articulo;

        public ArticuloController(BL.Articulo articulo)
        {
            _articulo = articulo;
        }

        [HttpGet]
        public IActionResult GetAll()
        {
            ML.Result result = _articulo.GetAll();
            if (result.Correct)
            {
                return Ok(result);
            }
            else
            {
                return BadRequest(result);
            }
        }

        [HttpGet("{IdArticulo}")]
        public IActionResult GetById(int IdArticulo)
        {
            ML.Result result = _articulo.GetById(IdArticulo);
            if (result.Correct)
            {
                return Ok(result);
            }
            else
            {
                return BadRequest(result);
            }
        }

        [HttpPost]
        public IActionResult Add([FromBody] ML.Articulo articulo)
        {
            ML.Result result = _articulo.Add(articulo);
            if (result.Correct)
            {
                return Ok(result);
            }
            else
            {
                return BadRequest(result);
            }
        }

        [HttpPut]
        public IActionResult Update([FromBody] ML.Articulo articulo)
        {
            ML.Result result = _articulo.Update(articulo);
            if (result.Correct)
            {
                return Ok(result);
            }
            else
            {
                return BadRequest(result);
            }
        }

        [HttpDelete("{IdArticulo}")]
        public IActionResult Delete(int IdArticulo)
        {
            ML.Result result = _articulo.Delete(IdArticulo);
            if (result.Correct)
            {
                return Ok(result);
            }
            else
            {
                return BadRequest(result);
            }
        }
    }
}
