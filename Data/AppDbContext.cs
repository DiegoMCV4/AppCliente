using Microsoft.EntityFrameworkCore;
using AppointmentManager.Api.Models;

namespace AppointmentManager.Api.Data
{
    public class AppDbContext(DbContextOptions<AppDbContext> options) : DbContext(options)
    {

        public required DbSet<Client> Clients { get; set; }
        public required DbSet<Professional> Professionals { get; set; }
        public required DbSet<Service> Services { get; set; }
        public required DbSet<Appointment> Appointments { get; set; }
    }
}
