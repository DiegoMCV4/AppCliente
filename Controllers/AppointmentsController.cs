using Microsoft.AspNetCore.Mvc;
using AppointmentManager.Api.Data;
using AppointmentManager.Api.Models;
using Microsoft.EntityFrameworkCore;

namespace AppointmentManager.Api.Controllers
{
    [Route("api/citas")]
    [ApiController]
    public class CitasController : ControllerBase
    {
        private readonly AppDbContext _context;
    public CitasController(AppDbContext context) => _context = context;

        [HttpGet]
        public async Task<ActionResult<IEnumerable<Appointment>>> GetCitas()
            => await _context.Appointments.ToListAsync();

        [HttpGet("{id}")]
        public async Task<ActionResult<Appointment>> GetCita(int id)
        {
            var item = await _context.Appointments.FindAsync(id);
            if (item == null) return NotFound();
            return item;
        }

        [HttpPost]
        public async Task<ActionResult<Appointment>> CreateCita(Appointment appointment)
        {
            _context.Appointments.Add(appointment);
            await _context.SaveChangesAsync();
            return CreatedAtAction(nameof(GetCita), new { id = appointment.Id }, appointment);
        }

        [HttpPut("{id}")]
        public async Task<IActionResult> UpdateCita(int id, Appointment appointment)
        {
            if (id != appointment.Id) return BadRequest();
            _context.Entry(appointment).State = EntityState.Modified;
            await _context.SaveChangesAsync();
            return NoContent();
        }

        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteCita(int id)
        {
            var item = await _context.Appointments.FindAsync(id);
            if (item == null) return NotFound();
            _context.Appointments.Remove(item);
            await _context.SaveChangesAsync();
            return NoContent();
        }
    }
}
