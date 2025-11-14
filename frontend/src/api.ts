import axios from 'axios'

const api = axios.create({
  baseURL: 'http://localhost:5000/api',
  timeout: 5000,
  headers: { 'Content-Type': 'application/json' }
})

export type AppointmentDto = {
  id?: number
  doctorId: number
  patientId: number
  appointmentDate: string
  notes: string
  status: string
  createdAt?: string
}

export async function getAppointments(): Promise<AppointmentDto[]> {
  const res = await api.get('/citas')
  return res.data as AppointmentDto[]
}

export async function getAppointment(id: number): Promise<AppointmentDto> {
  const res = await api.get(`/citas/${id}`)
  return res.data as AppointmentDto
}

export async function createAppointment(payload: AppointmentDto): Promise<AppointmentDto> {
  const res = await api.post('/citas', payload)
  return res.data as AppointmentDto
}

export async function updateAppointment(id: number, payload: AppointmentDto): Promise<void> {
  await api.put(`/citas/${id}`, payload)
}

export async function deleteAppointment(id: number): Promise<void> {
  await api.delete(`/citas/${id}`)
}

export default api

// --- Clients
export type ClientDto = {
  id?: number
  name: string
  birthDate?: string | null
  phone: string
  email: string
  createdAt?: string
}

export async function getClients(): Promise<ClientDto[]> {
  const res = await api.get('/clientes')
  return res.data as ClientDto[]
}

export async function createClient(payload: ClientDto): Promise<ClientDto> {
  const res = await api.post('/clientes', payload)
  return res.data as ClientDto
}

// --- Professionals
export type ProfessionalDto = {
  id?: number
  name: string
  specialty: string
  phone: string
  email: string
  createdAt?: string
}

export async function getProfessionals(): Promise<ProfessionalDto[]> {
  const res = await api.get('/profesionales')
  return res.data as ProfessionalDto[]
}

export async function createProfessional(payload: ProfessionalDto): Promise<ProfessionalDto> {
  const res = await api.post('/profesionales', payload)
  return res.data as ProfessionalDto
}

export async function updateProfessional(id: number, payload: ProfessionalDto): Promise<void> {
  await api.put(`/profesionales/${id}`, payload)
}

export async function deleteProfessional(id: number): Promise<void> {
  await api.delete(`/profesionales/${id}`)
}

// --- Services
export type ServiceDto = {
  id?: number
  name: string
  price: number
  description: string
}

export async function getServices(): Promise<ServiceDto[]> {
  const res = await api.get('/servicios')
  return res.data as ServiceDto[]
}

export async function createService(payload: ServiceDto): Promise<ServiceDto> {
  const res = await api.post('/servicios', payload)
  return res.data as ServiceDto
}

export async function updateService(id: number, payload: ServiceDto): Promise<void> {
  await api.put(`/servicios/${id}`, payload)
}

export async function deleteService(id: number): Promise<void> {
  await api.delete(`/servicios/${id}`)
}
