using Microsoft.EntityFrameworkCore;
using AppointmentManager.Api.Data;
using System.Diagnostics;
using System.Linq;
using Microsoft.AspNetCore.Hosting.Server;
using Microsoft.AspNetCore.Hosting.Server.Features;

var builder = WebApplication.CreateBuilder(args);

// Cadena de conexión Somee desde appsettings.json
var connectionString = builder.Configuration.GetConnectionString("DefaultConnection");

// Configurar DbContext: usar InMemory en Development para facilitar pruebas locales
if (builder.Environment.IsDevelopment())
{
    builder.Services.AddDbContext<AppDbContext>(options =>
        options.UseInMemoryDatabase("AppointmentManagerDev"));
}
else
{
    // En producción usar SQL Server (cadena en appsettings.json o variable de entorno)
    builder.Services.AddDbContext<AppDbContext>(options =>
        options.UseSqlServer(connectionString));
}

builder.Services.AddControllers();

// Swagger
builder.Services.AddEndpointsApiExplorer();
    builder.Services.AddSwaggerGen(c =>
    {
        c.SwaggerDoc("v1", new Microsoft.OpenApi.Models.OpenApiInfo
        {
            Version = "v1",
            Title = "Gestor de Citas API",
            Description = "API RESTful para la gestión de citas y servicios"
        });
    });

// CORS
builder.Services.AddCors(o => o.AddPolicy("AllowAll", b => b.AllowAnyOrigin().AllowAnyMethod().AllowAnyHeader()));

var app = builder.Build();

// Middleware
app.UseHttpsRedirection();
app.UseCors("AllowAll");
app.UseAuthorization();

// Habilitar Swagger siempre (útil en desarrollo local)
app.UseSwagger();
app.UseSwaggerUI(c =>
{
    c.SwaggerEndpoint("/swagger/v1/swagger.json", "Gestor de Citas API v1");
    c.RoutePrefix = "swagger"; // Swagger UI en /swagger
});

// Redirigir la raíz al Swagger UI para conveniencia
app.MapGet("/", (Microsoft.AspNetCore.Http.HttpContext ctx) =>
{
    ctx.Response.Redirect("/swagger/index.html");
    return Task.CompletedTask;
});

// Abrir el navegador automáticamente en la URL de Swagger al iniciar la app
app.Lifetime.ApplicationStarted.Register(() =>
{
    try
    {
        // Obtener la(s) direcciones en las que el servidor está escuchando
        var server = app.Services.GetService<IServer>();
        var addressesFeature = server?.Features.Get<IServerAddressesFeature>();
        var address = addressesFeature?.Addresses.FirstOrDefault() ?? app.Urls.FirstOrDefault() ?? builder.Configuration["ASPNETCORE_URLS"] ?? "http://localhost:5000";
        if (address.Contains("+")) address = address.Replace("+", "localhost");
        // construir URL exacta a Swagger
        var baseUrl = address;
        if (!baseUrl.EndsWith("/")) baseUrl += "/";
        var url = baseUrl + "swagger/index.html";

        var psi = new ProcessStartInfo
        {
            FileName = url,
            UseShellExecute = true
        };
        Process.Start(psi);
    }
    catch
    {
        // No bloquear el arranque si falla abrir el navegador
    }
});

app.MapControllers();
app.Run();
