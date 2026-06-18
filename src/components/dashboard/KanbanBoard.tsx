"use client"
import React from 'react'
import KanbanColumn from './KanbanColumn'

type Ticket = any

export const KanbanBoard: React.FC<{ tickets?: Ticket[]; currentUser?: any }> = ({ tickets = [], currentUser }) => {
  // Group by database status values
  const antrean = tickets.filter((t) => t?.status === 'QUEUE')
  const diproses = tickets.filter((t) => t?.status === 'IN_PROGRESS')
  const selesai = tickets.filter((t) => t?.status === 'COMPLETED')

  return (
    <div className="grid grid-cols-3 gap-6">
      <KanbanColumn title="Antrean" tasks={antrean} bgClass="bg-slate-100" />
      <KanbanColumn title="Diproses" tasks={diproses} bgClass="bg-blue-50/50" />
      <KanbanColumn title="Selesai" tasks={selesai} bgClass="bg-green-50/50" showInvoice={currentUser?.role === 'CASHIER'} />
    </div>
  )
}

export default KanbanBoard
