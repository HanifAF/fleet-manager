"use client"
import React, { useState, useEffect } from 'react'
import { createPortal } from 'react-dom'
import { X, CheckCircle } from 'lucide-react'
import { archiveTicket } from '../../app/actions/ticketActions'

interface Props {
  isOpen: boolean
  onClose: () => void
  ticket?: any
}

export const PaymentModal: React.FC<Props> = ({ isOpen, onClose, ticket }) => {
  const [paymentMethod, setPaymentMethod] = useState<'CASH' | 'TRANSFER'>('CASH')
  const [mounted, setMounted] = useState(false)
  const [isProcessing, setIsProcessing] = useState(false)

  useEffect(() => setMounted(true), [])

  if (!isOpen || !mounted) return null

  const modal = (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 backdrop-blur-sm p-4">
      <div className="w-full max-w-md bg-white rounded-xl shadow-2xl p-6 relative">
        <button onClick={onClose} className="absolute top-6 right-6 text-slate-500 hover:text-slate-700">
          <X className="h-5 w-5" />
        </button>

        <h2 className="text-sm font-bold text-gray-600 uppercase tracking-wider mb-4">Pilih Pembayaran</h2>

        <div className="bg-slate-50 border border-gray-100 rounded-lg p-4 mb-6">
          <div className="grid grid-cols-2 gap-y-3 gap-x-4">

            <div>
              <span className="block text-xs font-medium text-gray-500 uppercase tracking-wider mb-1">Plat Nomor</span>
                <span className="block text-sm font-bold text-gray-900">{ticket?.vehicle?.plate || '-'}</span>
            </div>

            <div>
              <span className="block text-xs font-medium text-gray-500 uppercase tracking-wider mb-1">Tipe Kendaraan</span>
              <span className="block text-sm font-bold text-gray-900">{ticket?.vehicle?.brand || '-'}</span>
            </div>

            <div className="col-span-2 pt-2 border-t border-gray-200/60 mt-1">
              <span className="block text-xs font-medium text-gray-500 uppercase tracking-wider mb-1">Nama Konsumen</span>
              <span className="block text-sm font-bold text-gray-900">{ticket?.vehicle?.customer?.name || '-'}</span>
            </div>
          </div>
        </div>

        <div>
          <div className="flex justify-between">
            <div className="text-sm text-gray-500">Subtotal</div>
            <div className="text-sm text-gray-700">Rp 2.775.000</div>
          </div>

          <div className="flex justify-between mt-3">
            <div className="text-sm text-gray-500">PPN (11%)</div>
            <div className="text-sm text-gray-700">Rp 305.250</div>
          </div>

          <hr className="my-4 border-gray-200" />

          <div className="flex justify-between items-end">
            <div className="font-bold text-gray-900">Total</div>
            <div className="text-3xl font-bold text-blue-900">Rp 3.080.250</div>
          </div>
        </div>

        {ticket?.status === 'COMPLETED' && (
          <>
            <h3 className="text-xs font-bold text-gray-500 uppercase tracking-wider mt-8 mb-3">Payment Method</h3>

            <div className="mt-4">
              <label className="block text-sm font-medium mb-1">Metode Pembayaran</label>
              <select
                value={paymentMethod}
                onChange={(e) => setPaymentMethod(e.target.value as any)}
                className="w-full border rounded p-2"
              >
                <option value="CASH">Tunai (Cash)</option>
                <option value="TRANSFER">Transfer Bank</option>
              </select>
            </div>
          </>
        )}

        <div className="mt-8 space-y-3">
          <button
            onClick={async () => {
              const handleKonfirmasi = async () => {
                if (ticket?.id && ticket?.status === 'COMPLETED') {
                  try {
                    setIsProcessing(true)
                    await archiveTicket(ticket.id, paymentMethod)
                    try { window.print() } catch (e) { console.warn('window.print failed', e) }
                    onClose()
                  } catch (err) {
                    console.error('Gagal mengarsipkan tiket:', err)
                    alert('Gagal mengarsipkan tiket')
                  } finally {
                    setIsProcessing(false)
                  }
                  return
                }
                onClose()
              }

              await handleKonfirmasi()
            }}
            disabled={isProcessing}
            className="w-full bg-blue-900 text-white py-3 rounded-lg font-bold flex justify-center items-center gap-2"
          >
            <CheckCircle className="h-5 w-5" /> {ticket?.status === 'COMPLETED' ? (isProcessing ? 'Memproses...' : 'Konfirmasi Pembayaran & Cetak') : (isProcessing ? 'Memproses...' : 'Konfirmasi Pembayaran')}
          </button>

          <button onClick={onClose} className="w-full border border-blue-900 text-blue-900 py-3 rounded-lg font-bold hover:bg-blue-50">
            Simpan Draft
          </button>
        </div>
      </div>
    </div>
  )

  return createPortal(modal, document.body)
}

export default PaymentModal
