using Microsoft.AspNetCore.Mvc;
using AppointmentManager.Api.Data;
using AppointmentManager.Api.Models;
using Microsoft.EntityFrameworkCore;

namespace AppointmentManager.Api.Controllers
{
    [Route("api/clientes")]
    [ApiController]
    public class ClientesController : ControllerBase
    {
        private readonly AppDbContext _context;
    public ClientesController(AppDbContext context) => _context = context;

        [HttpGet]
        public async Task<ActionResult<IEnumerable<Client>>> GetClientes()
            => await _context.Clients.ToListAsync();

        [HttpGet("{id}")]
        public async Task<ActionResult<Client>> GetCliente(int id)
        {
            var client = await _context.Clients.FindAsync(id);
            if (client == null) return NotFound();
            return client;
        }

        [HttpPost]
        public async Task<ActionResult<Client>> CreateCliente(Client client)
        {
            _context.Clients.Add(client);
            await _context.SaveChangesAsync();
            return CreatedAtAction(nameof(GetCliente), new { id = client.Id }, client);
        }
    }
}
