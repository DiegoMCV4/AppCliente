using Microsoft.AspNetCore.Mvc;
using AppointmentManager.Api.Data;
using AppointmentManager.Api.Models;
using Microsoft.EntityFrameworkCore;

namespace AppointmentManager.Api.Controllers
{
    [Route("api/profesionales")]
    [ApiController]
    public class ProfesionalesController : ControllerBase
    {
        private readonly AppDbContext _context;
    public ProfesionalesController(AppDbContext context) => _context = context;

        [HttpGet]
        public async Task<ActionResult<IEnumerable<Professional>>> GetProfesionales()
            => await _context.Professionals.ToListAsync();

        [HttpGet("{id}")]
        public async Task<ActionResult<Professional>> GetProfesional(int id)
        {
            var item = await _context.Professionals.FindAsync(id);
            if (item == null) return NotFound();
            return item;
        }

        [HttpPost]
        public async Task<ActionResult<Professional>> CreateProfesional(Professional professional)
        {
            _context.Professionals.Add(professional);
            await _context.SaveChangesAsync();
            return CreatedAtAction(nameof(GetProfesional), new { id = professional.Id }, professional);
        }

        [HttpPut("{id}")]
        public async Task<IActionResult> UpdateProfesional(int id, Professional professional)
        {
            if (id != professional.Id) return BadRequest();
            _context.Entry(professional).State = EntityState.Modified;
            await _context.SaveChangesAsync();
            return NoContent();
        }

        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteProfesional(int id)
        {
            var item = await _context.Professionals.FindAsync(id);
            if (item == null) return NotFound();
            _context.Professionals.Remove(item);
            await _context.SaveChangesAsync();
            return NoContent();
        }
    }
}
