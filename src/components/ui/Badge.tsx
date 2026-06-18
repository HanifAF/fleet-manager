import React from 'react'

type Variant = 'HIGH' | 'ROUTINE' | 'INSPECTION' | 'DEFAULT'

const variantMap: Record<Variant, string> = {
  HIGH: 'bg-red-100 text-red-700',
  ROUTINE: 'bg-purple-100 text-purple-700',
  INSPECTION: 'bg-yellow-100 text-yellow-800',
  DEFAULT: 'bg-slate-100 text-slate-700',
}

export const Badge: React.FC<{ variant?: Variant; children?: React.ReactNode }> = ({
  variant = 'DEFAULT',
  children,
}) => {
  return (
    <span className={`inline-flex items-center px-2 py-0.5 text-xs font-medium rounded-full ${variantMap[variant]}`}>
      {children}
    </span>
  )
}

export default Badge
