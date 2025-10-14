using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using System.Text.Json.Serialization;

namespace AppointmentManager.Api.Models
{
    [Table("Doctors")]
    public class Professional
    {
        [Key]
        [JsonPropertyName("id")] public int Id { get; set; }
        [JsonPropertyName("nombre")] public required string Name { get; set; }
        [JsonPropertyName("especialidad")] public required string Specialty { get; set; }
        [JsonPropertyName("telefono")] public required string Phone { get; set; }
        [JsonPropertyName("email")] public required string Email { get; set; }
        [JsonPropertyName("creadoEn")] public DateTime CreatedAt { get; set; }
    }
}
