import React, { useEffect, useState } from 'react'
import {
  // Appointments
  getAppointments,
  createAppointment,
  updateAppointment,
  deleteAppointment,
  type AppointmentDto,
  // Clients
  getClients,
  createClient,
  type ClientDto,
  // Professionals
  getProfessionals,
  createProfessional,
  updateProfessional,
  deleteProfessional,
  type ProfessionalDto,
  // Services
  getServices,
  createService,
  updateService,
  deleteService,
  type ServiceDto
} from './api'
import AppointmentForm from './AppointmentForm'
import ClientForm from './ClientForm'
import ProfessionalForm from './ProfessionalForm'
import ServiceForm from './ServiceForm'

export default function App() {
  const [appointments, setAppointments] = useState<AppointmentDto[]>([])
  const [loading, setLoading] = useState(true)
  const [editing, setEditing] = useState<AppointmentDto | null>(null)
  const [isDark, setIsDark] = useState<boolean>(() => {
    try {
      return localStorage.getItem('theme') !== 'light'
    } catch {
      return true
    }
  })
  // Clients, professionals and services state
  const [clients, setClients] = useState<ClientDto[]>([])
  const [professionals, setProfessionals] = useState<ProfessionalDto[]>([])
  const [services, setServices] = useState<ServiceDto[]>([])
  const [editingProfessional, setEditingProfessional] = useState<ProfessionalDto | null>(null)
  const [editingService, setEditingService] = useState<ServiceDto | null>(null)

  async function load() {
    setLoading(true)
    try {
      const data = await getAppointments()
      setAppointments(data)
    } catch (e) {
      console.error(e)
    } finally {
      setLoading(false)
    }
  }

  async function loadAuxiliary() {
    try {
      const [cls, pros, srv] = await Promise.all([getClients(), getProfessionals(), getServices()])
      setClients(cls)
      setProfessionals(pros)
      setServices(srv)
    } catch (e) {
      console.error('Error cargando clientes/profesionales/servicios', e)
    }
  }

  useEffect(() => {
    void load()
    void loadAuxiliary()
  }, [])

  useEffect(() => {
    try {
      if (isDark) document.body.classList.add('theme-dark')
      else document.body.classList.remove('theme-dark')
      localStorage.setItem('theme', isDark ? 'dark' : 'light')
    } catch {}
  }, [isDark])

  async function handleCreate(payload: AppointmentDto) {
    const created = await createAppointment(payload)
    setAppointments((s) => [created, ...s])
  }

  async function handleDelete(id?: number) {
    if (!id) return
    if (!confirm('¿Eliminar esta cita?')) return
    await deleteAppointment(id)
    setAppointments((s) => s.filter((x) => x.id !== id))
  }

  async function handleUpdate(payload: AppointmentDto) {
    if (!payload.id) return
    await updateAppointment(payload.id, payload)
    setAppointments((s) => s.map((a) => (a.id === payload.id ? { ...a, ...payload } : a)))
    setEditing(null)
  }

  return (
    <div className="container">
      <header className="app-header">
        <div className="brand">
          <div className="logo">AM</div>
          <div>
            <div className="title">Appointment Manager</div>
            <div className="subtitle">Gestor de citas — Administra clientes, profesionales y servicios</div>
          </div>
        </div>
        <div className="stack">
          <button className="btn btn-ghost" onClick={() => { void load(); void loadAuxiliary() }}>Refrescar</button>
          <button
            className={`theme-toggle ${isDark ? 'on' : ''}`}
            onClick={() => setIsDark((s) => !s)}
            aria-pressed={isDark}
            title="Alternar tema claro/oscuro"
          >
            {isDark ? (
              <>
                <svg className="icon" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
                  <path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z" fill="currentColor" />
                </svg>
                <span className="label">Oscuro</span>
              </>
            ) : (
              <>
                <svg className="icon" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
                  <path d="M12 3v2M12 19v2M4.2 4.2l1.4 1.4M18.4 18.4l1.4 1.4M1 12h2M21 12h2M4.2 19.8l1.4-1.4M18.4 5.6l1.4-1.4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  <circle cx="12" cy="12" r="3" fill="currentColor" />
                </svg>
                <span className="label">Claro</span>
              </>
            )}
          </button>
        </div>
      </header>

      <section className="card">
        <h3 className="card-title">{editing ? 'Editar cita' : 'Crear nueva cita'}</h3>
        <AppointmentForm
          initial={editing ?? undefined}
          onCancel={() => setEditing(null)}
          onSubmit={editing ? handleUpdate : handleCreate}
        />
      </section>

      <section className="card">
        <h3 className="card-title">Clientes</h3>
        <ClientForm onSubmit={async (p) => { const c = await createClient(p); setClients((s: ClientDto[]) => [c, ...s]) }} />
        <div style={{ marginTop: 12 }}>
          {clients.length === 0 ? <p className="muted">No hay clientes.</p> : (
            <table>
              <thead>
                <tr><th>ID</th><th>Nombre</th><th>Teléfono</th><th>Email</th></tr>
              </thead>
              <tbody>
                {clients.map((c) => (
                  <tr key={c.id}><td>{c.id}</td><td>{c.name}</td><td>{c.phone}</td><td>{c.email}</td></tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </section>

      <section className="card">
        <h3 className="card-title">Profesionales</h3>
        {editingProfessional ? (
          <div style={{ marginBottom: 8 }}>
            <h4 className="muted">Editar profesional</h4>
            <ProfessionalForm initial={editingProfessional} onCancel={() => setEditingProfessional(null)} onSubmit={async (p) => { if (editingProfessional?.id) { await updateProfessional(editingProfessional.id, p); setProfessionals((s) => s.map(x => x.id === editingProfessional.id ? { ...x, ...p } : x)); setEditingProfessional(null) } }} />
          </div>
        ) : (
          <ProfessionalForm onSubmit={async (p) => { const pr = await createProfessional(p); setProfessionals((s: ProfessionalDto[]) => [pr, ...s]) }} />
        )}
        <div style={{ marginTop: 10 }}>
          {professionals.length === 0 ? <p className="muted">No hay profesionales.</p> : (
            <table>
              <thead>
                <tr><th>ID</th><th>Nombre</th><th>Especialidad</th><th>Teléfono</th><th>Email</th><th>Acciones</th></tr>
              </thead>
              <tbody>
                {professionals.map((p) => (
                  <tr key={p.id}>
                    <td>{p.id}</td>
                    <td>{p.name}</td>
                    <td>{p.specialty}</td>
                    <td>{p.phone}</td>
                    <td>{p.email}</td>
                    <td>
                      <button className="btn btn-ghost" onClick={() => setEditingProfessional(p)}>Editar</button>
                      <button className="btn btn-danger" onClick={async () => { if (p.id) { await deleteProfessional(p.id); setProfessionals((s) => s.filter(x => x.id !== p.id)) } }} style={{ marginLeft: 8 }}>Eliminar</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </section>

      <section className="card">
        <h3 className="card-title">Servicios</h3>
        {editingService ? (
          <div style={{ marginBottom: 8 }}>
            <h4 className="muted">Editar servicio</h4>
            <ServiceForm initial={editingService} onCancel={() => setEditingService(null)} onSubmit={async (p) => { if (editingService?.id) { await updateService(editingService.id, p); setServices((cur) => cur.map(x => x.id === editingService.id ? { ...x, ...p } : x)); setEditingService(null) } }} />
          </div>
        ) : (
          <ServiceForm onSubmit={async (s) => { const srv = await createService(s); setServices((cur: ServiceDto[]) => [srv, ...cur]) }} />
        )}
        <div style={{ marginTop: 10 }}>
          {services.length === 0 ? <p className="muted">No hay servicios.</p> : (
            <table>
              <thead>
                <tr><th>ID</th><th>Nombre</th><th>Precio</th><th>Descripción</th><th>Acciones</th></tr>
              </thead>
              <tbody>
                {services.map((s) => (
                  <tr key={s.id}>
                    <td>{s.id}</td>
                    <td>{s.name}</td>
                    <td>{s.price}</td>
                    <td>{s.description}</td>
                    <td>
                      <button className="btn btn-ghost" onClick={() => setEditingService(s)}>Editar</button>
                      <button className="btn btn-danger" onClick={async () => { if (s.id) { await deleteService(s.id); setServices((cur) => cur.filter(x => x.id !== s.id)) } }} style={{ marginLeft: 8 }}>Eliminar</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </section>

      <section className="card">
        <h3 className="card-title">Listado de citas</h3>
        {loading ? (
          <p className="muted">Cargando...</p>
        ) : appointments.length === 0 ? (
          <p className="muted">No hay citas.</p>
        ) : (
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Doctor</th>
                <th>Paciente</th>
                <th>Fecha</th>
                <th>Notas</th>
                <th>Estado</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {appointments.map((a) => (
                <tr key={a.id}>
                  <td>{a.id}</td>
                  <td>{a.doctorId}</td>
                  <td>{a.patientId}</td>
                  <td>{new Date(a.appointmentDate).toLocaleString()}</td>
                  <td>{a.notes}</td>
                  <td>{a.status}</td>
                  <td>
                    <button className="btn btn-ghost" onClick={() => setEditing(a)}>Editar</button>
                    <button className="btn btn-danger" onClick={() => void handleDelete(a.id)} style={{ marginLeft: 8 }}>
                      Eliminar
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </section>
    </div>
  )
}
