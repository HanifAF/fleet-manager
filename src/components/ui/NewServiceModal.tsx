"use client"
import React, { useState } from 'react'
import { X } from 'lucide-react'

type Props = {
  isOpen: boolean
  onClose: () => void
  // onSuccess receives the plain data object (no DB writes here)
  onSuccess?: (data: any) => Promise<any> | void
}

export const NewServiceModal: React.FC<Props> = ({ isOpen, onClose, onSuccess }) => {
  const [form, setForm] = useState({ plate: '', customer: '', brand: '', phone: '', km: '', issue: '' })
  const [isPending, setIsPending] = useState(false)

  if (!isOpen) return null

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsPending(true)
    try {
      const formData = new FormData(e.currentTarget)
      const data = Object.fromEntries(formData.entries())
      // Pass the plain object to parent via onSuccess — DO NOT perform DB ops here
      if (onSuccess) {
        await onSuccess(data)
      }
      // leave closing/opening to the parent handler
      // reset local form for cleanliness
      setForm({ plate: '', customer: '', brand: '', phone: '', km: '', issue: '' })
    } catch (err) {
      console.error(err)
      alert('Terjadi kesalahan saat memproses data')
    } finally {
      setIsPending(false)
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 backdrop-blur-sm">
      <div className="bg-white rounded-xl shadow-xl w-full max-w-2xl overflow-hidden">
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <div>
            <h3 className="text-blue-900 text-xl font-bold">New Service Ticket</h3>
          </div>
          <button onClick={onClose} className="text-slate-500 hover:text-slate-700">
            <X className="h-5 w-5" />
          </button>
        </div>

        <form id="new-service-form" onSubmit={handleSubmit} className="p-6 space-y-6">
          <div className="grid grid-cols-2 gap-6">
            <div>
              <label className="text-sm font-semibold text-gray-700 mb-2 block">Plat Nomor</label>
              <input name="plate" value={form.plate} onChange={(e) => setForm({ ...form, plate: e.target.value })} placeholder="B 1234 XYZ" className="border border-gray-300 rounded-lg px-4 py-2 w-full focus:ring-2 focus:ring-blue-600 focus:outline-none" />
            </div>
            <div>
              <label className="text-sm font-semibold text-gray-700 mb-2 block">Nama Konsumen</label>
              <input name="customerName" value={form.customer} onChange={(e) => setForm({ ...form, customer: e.target.value })} placeholder="Budi Santoso" className="border border-gray-300 rounded-lg px-4 py-2 w-full focus:ring-2 focus:ring-blue-600 focus:outline-none" />
            </div>
            <div>
              <label className="text-sm font-semibold text-gray-700 mb-2 block">Merk / Tipe</label>
              <input name="brand" value={form.brand} onChange={(e) => setForm({ ...form, brand: e.target.value })} placeholder="Toyota Innova" className="border border-gray-300 rounded-lg px-4 py-2 w-full focus:ring-2 focus:ring-blue-600 focus:outline-none" />
            </div>
            <div>
              <label className="text-sm font-semibold text-gray-700 mb-2 block">No. WhatsApp</label>
              <input name="whatsapp" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="+62 812 3456 7890" className="border border-gray-300 rounded-lg px-4 py-2 w-full focus:ring-2 focus:ring-blue-600 focus:outline-none" />
            </div>
            <div>
              <label className="text-sm font-semibold text-gray-700 mb-2 block">Jumlah KM</label>
              <input name="mileage" value={form.km} onChange={(e) => setForm({ ...form, km: e.target.value })} placeholder="Misal: 45000" className="border border-gray-300 rounded-lg px-4 py-2 w-full focus:ring-2 focus:ring-blue-600 focus:outline-none" />
            </div>
          </div>

          <div>
            <label className="text-sm font-semibold text-gray-700 mb-2 block">Keluhan / Masalah</label>
            <textarea name="complaint" value={form.issue} onChange={(e) => setForm({ ...form, issue: e.target.value })} placeholder="Jelaskan detail kendala pada kendaraan..." rows={4} className="border border-gray-300 rounded-lg px-4 py-2 w-full focus:ring-2 focus:ring-blue-600 focus:outline-none" />
          </div>
        </form>

        <div className="border-t border-gray-200 p-4 px-6 bg-white">
          <div className="flex justify-end gap-3">
            <button onClick={onClose} className="px-6 py-2 border border-blue-900 text-blue-900 rounded-lg font-semibold hover:bg-blue-50">Batal</button>
            <button type="submit" form="new-service-form" disabled={isPending} className="px-6 py-2 bg-blue-900 text-white rounded-lg font-semibold hover:bg-blue-800 disabled:opacity-50">
              {isPending ? 'Menyimpan...' : 'Buat Tiket'}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default NewServiceModal
