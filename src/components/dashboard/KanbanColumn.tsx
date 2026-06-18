"use client"
import React from 'react'
import TaskCard from './TaskCard'
import Badge from '../ui/Badge'

export const KanbanColumn: React.FC<{
  title: string
  tasks: any[]
  bgClass?: string
  showInvoice?: boolean
}> = ({ title, tasks = [], bgClass = 'bg-slate-100', showInvoice }) => {
  return (
    <div className={`flex flex-col gap-4 p-4 rounded-xl ${bgClass}`}>
      <div className="flex items-center justify-between">
        <h4 className="font-semibold text-sm text-slate-700">{title}</h4>
        <Badge variant="DEFAULT">{tasks.length}</Badge>
      </div>

      <div className="flex flex-col gap-3">
        {tasks.map((t) => (
          <TaskCard key={t.id} ticket={t} showInvoice={showInvoice} />
        ))}
      </div>

      
    </div>
  )
}

export default KanbanColumn
