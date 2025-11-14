import React, { useState, useEffect } from 'react'
import type { ServiceDto } from './api'

type Props = {
  initial?: Partial<ServiceDto>
  onCancel?: () => void
  onSubmit: (data: ServiceDto) => Promise<void>
}

export default function ServiceForm({ initial, onCancel, onSubmit }: Props) {
  const [name, setName] = useState(initial?.name ?? '')
  const [price, setPrice] = useState(initial?.price ?? 0)
  const [description, setDescription] = useState(initial?.description ?? '')
  const [submitting, setSubmitting] = useState(false)

  useEffect(() => {
    if (initial) {
      if (initial.name) setName(initial.name)
      if (initial.price) setPrice(initial.price)
      if (initial.description) setDescription(initial.description)
    }
  }, [initial])

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setSubmitting(true)
    try {
      await onSubmit({ name, price, description } as ServiceDto)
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
        <label>Precio</label>
        <input type="number" value={price} onChange={(e) => setPrice(Number(e.target.value))} required />
      </div>
      <div>
        <label>Descripción</label>
        <textarea value={description} onChange={(e) => setDescription(e.target.value)} required />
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
