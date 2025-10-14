using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using System.Text.Json.Serialization;

namespace AppointmentManager.Api.Models
{
    [Table("Patients")]
    public class Client
    {
    [Key]
    [JsonPropertyName("id")] public int Id { get; set; }
    [JsonPropertyName("nombre")] public required string Name { get; set; }
    [JsonPropertyName("fechaNacimiento")] public DateTime? BirthDate { get; set; }
    [JsonPropertyName("telefono")] public required string Phone { get; set; }
    [JsonPropertyName("email")] public required string Email { get; set; }
    [JsonPropertyName("creadoEn")] public DateTime CreatedAt { get; set; }
    }
}
