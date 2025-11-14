import React, { useState, useEffect } from 'react'
import type { AppointmentDto } from './api'

type Props = {
  initial?: Partial<AppointmentDto>
  onCancel?: () => void
  onSubmit: (data: AppointmentDto) => Promise<void>
}

export default function AppointmentForm({ initial, onCancel, onSubmit }: Props) {
  const [doctorId, setDoctorId] = useState(initial?.doctorId ?? 0)
  const [patientId, setPatientId] = useState(initial?.patientId ?? 0)
  const [appointmentDate, setAppointmentDate] = useState(
    initial?.appointmentDate ?? new Date().toISOString().slice(0, 16)
  )
  const [notes, setNotes] = useState(initial?.notes ?? '')
  const [status, setStatus] = useState(initial?.status ?? 'scheduled')
  const [submitting, setSubmitting] = useState(false)

  useEffect(() => {
    if (initial) {
      if (initial.doctorId) setDoctorId(initial.doctorId)
      if (initial.patientId) setPatientId(initial.patientId)
      if (initial.appointmentDate) setAppointmentDate(initial.appointmentDate)
      if (initial.notes) setNotes(initial.notes)
      if (initial.status) setStatus(initial.status)
    }
  }, [initial])

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setSubmitting(true)
    try {
      await onSubmit({
        doctorId,
        patientId,
        appointmentDate,
        notes,
        status
      } as AppointmentDto)
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="form">
      <div>
        <label>DoctorId</label>
        <input type="number" value={doctorId} onChange={(e) => setDoctorId(Number(e.target.value))} required />
      </div>
      <div>
        <label>PatientId</label>
        <input type="number" value={patientId} onChange={(e) => setPatientId(Number(e.target.value))} required />
      </div>
      <div>
        <label>Fecha y hora</label>
        <input type="datetime-local" value={appointmentDate} onChange={(e) => setAppointmentDate(e.target.value)} required />
      </div>
      <div>
        <label>Notas</label>
        <textarea value={notes} onChange={(e) => setNotes(e.target.value)} />
      </div>
      <div>
        <label>Estado</label>
        <select value={status} onChange={(e) => setStatus(e.target.value)}>
          <option value="scheduled">scheduled</option>
          <option value="confirmed">confirmed</option>
          <option value="cancelled">cancelled</option>
          <option value="done">done</option>
        </select>
      </div>
      <div style={{ marginTop: 10 }} className="actions">
        <button type="submit" disabled={submitting} className="btn btn-primary">{initial?.id ? 'Guardar' : 'Crear'}</button>
        {onCancel && (
          <button type="button" onClick={onCancel} className="btn btn-ghost" disabled={submitting}>
            Cancelar
          </button>
        )}
      </div>
    </form>
  )
}
