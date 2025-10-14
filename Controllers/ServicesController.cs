using Microsoft.AspNetCore.Mvc;
using AppointmentManager.Api.Data;
using AppointmentManager.Api.Models;
using Microsoft.EntityFrameworkCore;

namespace AppointmentManager.Api.Controllers
{
    [Route("api/servicios")]
    [ApiController]
    public class ServiciosController : ControllerBase
    {
        private readonly AppDbContext _context;
    public ServiciosController(AppDbContext context) => _context = context;

        [HttpGet]
        public async Task<ActionResult<IEnumerable<Service>>> GetServicios()
            => await _context.Services.ToListAsync();

        [HttpGet("{id}")]
        public async Task<ActionResult<Service>> GetServicio(int id)
        {
            var item = await _context.Services.FindAsync(id);
            if (item == null) return NotFound();
            return item;
        }

        [HttpPost]
        public async Task<ActionResult<Service>> CreateServicio(Service service)
        {
            _context.Services.Add(service);
            await _context.SaveChangesAsync();
            return CreatedAtAction(nameof(GetServicio), new { id = service.Id }, service);
        }

        [HttpPut("{id}")]
        public async Task<IActionResult> UpdateServicio(int id, Service service)
        {
            if (id != service.Id) return BadRequest();
            _context.Entry(service).State = EntityState.Modified;
            await _context.SaveChangesAsync();
            return NoContent();
        }

        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteServicio(int id)
        {
            var item = await _context.Services.FindAsync(id);
            if (item == null) return NotFound();
            _context.Services.Remove(item);
            await _context.SaveChangesAsync();
            return NoContent();
        }
    }
}
