"use client"
export const dynamic = 'force-dynamic'

import React, { useState, useEffect } from 'react'
import Topbar from '../../components/layout/Topbar'
import { getHistoryTickets } from '../actions/ticketActions'

function formatIDR(v?: number) {
  return (v ?? 0).toLocaleString('id-ID', { style: 'currency', currency: 'IDR' })
}

export default function HistoryPage() {
  const [search, setSearch] = useState('')
  const [tickets, setTickets] = useState<any[]>([])
  const [loading, setLoading] = useState(false)

  const fetchData = async (query: string) => {
    setLoading(true)
    try {
      const data = await getHistoryTickets(query || '')
      setTickets(data || [])
    } catch (e) {
      console.error('fetchData error', e)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    const delay = setTimeout(() => {
      fetchData(search)
    }, 500)
    return () => clearTimeout(delay)
  }, [search])

  // initial load
  useEffect(() => { fetchData('') }, [])

  return (
    <div className="flex flex-col h-screen p-6">
      <div className="mb-4">
        <Topbar title="History & Reports" subtitle="Riwayat layanan kendaraan dan laporan" />
      </div>

      <div className="mb-6">
        <h1 className="text-2xl font-bold mb-4">History & Reports</h1>
        <div className="flex gap-4 max-w-2xl">
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Cari plat atau nama pelanggan..."
            className="border p-2 rounded flex-grow"
          />
          <button onClick={() => fetchData(search)} className="bg-blue-600 text-white px-4 py-2 rounded">Cari</button>
        </div>
      </div>

      <div className="flex-grow overflow-y-auto pr-2 space-y-4">
        {loading && <div className="text-sm text-gray-500">Memuat data...</div>}
        {!loading && tickets.length === 0 && <div className="text-sm text-gray-500">Tidak ada data riwayat.</div>}
        {!loading && tickets.map((ticket: any) => (
          <div key={ticket.id} className="bg-white border rounded-lg p-4 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex justify-between items-start mb-2">
              <div>
                <p className="text-xs text-gray-500">{new Date(ticket.createdAt).toLocaleString()}</p>
                <h3 className="font-bold text-lg">{ticket.invoiceId}</h3>
                <p className="text-sm text-gray-700">{ticket.vehicle?.plate} — {ticket.vehicle?.customer?.name || '-'}</p>
              </div>
              <div className="text-right">
                <p className="text-xs text-gray-500">Total</p>
                <p className="font-bold text-lg">{formatIDR(Number(ticket.payment?.total ?? 0))}</p>
              </div>
            </div>

            <div className="mt-3 border-t pt-2">
              <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1">Items:</p>
              <ul className="text-sm space-y-1">
                {(ticket.items || []).map((item: any, idx: number) => (
                  <li key={idx} className="flex justify-between">
                    <span>{item.name} x{item.qty}</span>
                    <span className="text-gray-600">{formatIDR(Number(item.unitPrice) * Number(item.qty))}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
