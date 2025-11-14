import React, { useState, useEffect } from 'react'
import type { ProfessionalDto } from './api'

type Props = {
  initial?: Partial<ProfessionalDto>
  onCancel?: () => void
  onSubmit: (data: ProfessionalDto) => Promise<void>
}

export default function ProfessionalForm({ initial, onCancel, onSubmit }: Props) {
  const [name, setName] = useState(initial?.name ?? '')
  const [specialty, setSpecialty] = useState(initial?.specialty ?? '')
  const [phone, setPhone] = useState(initial?.phone ?? '')
  const [email, setEmail] = useState(initial?.email ?? '')
  const [submitting, setSubmitting] = useState(false)

  useEffect(() => {
    if (initial) {
      if (initial.name) setName(initial.name)
      if (initial.specialty) setSpecialty(initial.specialty)
      if (initial.phone) setPhone(initial.phone)
      if (initial.email) setEmail(initial.email)
    }
  }, [initial])

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setSubmitting(true)
    try {
      await onSubmit({ name, specialty, phone, email } as ProfessionalDto)
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="form">
      <div>
        <label>Nombre</label>
        <input value={name} onChange={(e) => setName(e.target.value)} required />
      </div>
      <div>
        <label>Especialidad</label>
        <input value={specialty} onChange={(e) => setSpecialty(e.target.value)} required />
      </div>
      <div>
        <label>Teléfono</label>
        <input value={phone} onChange={(e) => setPhone(e.target.value)} required />
      </div>
      <div>
        <label>Email</label>
        <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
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
