using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using System.Text.Json.Serialization;

namespace AppointmentManager.Api.Models
{
    [Table("Appointments")]
    public class Appointment
    {
        [Key]
        [JsonPropertyName("id")] public int Id { get; set; }

        [ForeignKey("Professional")]
        [JsonPropertyName("doctorId")] public int DoctorId { get; set; }

        [ForeignKey("Client")]
        [JsonPropertyName("pacienteId")] public int PatientId { get; set; }

        [JsonPropertyName("fecha")] public DateTime AppointmentDate { get; set; }
        [JsonPropertyName("notas")] public required string Notes { get; set; }
        [JsonPropertyName("estado")] public required string Status { get; set; }
        [JsonPropertyName("creadoEn")] public DateTime CreatedAt { get; set; }
    }
}
