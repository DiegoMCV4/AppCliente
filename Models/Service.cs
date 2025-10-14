using System.ComponentModel.DataAnnotations;
using System.Text.Json.Serialization;

namespace AppointmentManager.Api.Models
{
    public class Service
    {
        [Key]
        [JsonPropertyName("id")] public int Id { get; set; }
        [JsonPropertyName("nombre")] public required string Name { get; set; }
        [JsonPropertyName("precio")] public decimal Price { get; set; }
        [JsonPropertyName("descripcion")] public required string Description { get; set; }
    }
}
