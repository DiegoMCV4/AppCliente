import React, { useState, useEffect } from 'react'
import type { ClientDto } from './api'

type Props = {
  initial?: Partial<ClientDto>
  onCancel?: () => void
  onSubmit: (data: ClientDto) => Promise<void>
}

export default function ClientForm({ initial, onCancel, onSubmit }: Props) {
  const [name, setName] = useState(initial?.name ?? '')
  const [birthDate, setBirthDate] = useState(initial?.birthDate ?? '')
  const [phone, setPhone] = useState(initial?.phone ?? '')
  const [email, setEmail] = useState(initial?.email ?? '')
  const [submitting, setSubmitting] = useState(false)

  useEffect(() => {
    if (initial) {
      if (initial.name) setName(initial.name)
      if (initial.birthDate) setBirthDate(initial.birthDate)
      if (initial.phone) setPhone(initial.phone)
      if (initial.email) setEmail(initial.email)
    }
  }, [initial])

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setSubmitting(true)
    try {
      await onSubmit({ name, birthDate: birthDate || undefined, phone, email } as ClientDto)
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
        <label>Fecha de nacimiento</label>
        <input type="date" value={birthDate ?? ''} onChange={(e) => setBirthDate(e.target.value)} />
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
