import { Task, User } from '../types'

export const users: User[] = [
  {
    id: 'u1',
    name: 'Admin User',
    role: 'ADMIN_PENERIMAAN',
    avatar: '',
  },
  {
    id: 'u2',
    name: 'Kasir User',
    role: 'KASIR',
    avatar: '',
  },
]

export const historyRecords = [
  {
    id: '#SRV-8901',
    date: '2025-10-24',
    plateNo: 'AB 1234 XY',
    customerName: 'Budi Santoso',
    totalCost: 350000,
    status: 'SELESAI',
  },
  {
    id: '#SRV-8902',
    date: '2025-10-23',
    plateNo: 'B 1789 CD',
    customerName: 'Siti Aminah',
    totalCost: 250000,
    status: 'SELESAI',
  },
  {
    id: '#SRV-8903',
    date: '2025-10-22',
    plateNo: 'AE 5566 ZZ',
    customerName: 'Andi Pratama',
    totalCost: 450000,
    status: 'SELESAI',
  },
  {
    id: '#SRV-8904',
    date: '2025-10-25',
    plateNo: 'D 4521 EF',
    customerName: 'Dewi Lestari',
    totalCost: 120000,
    status: 'TERTUNDA',
  },
]


export const tasks: Task[] = [
  {
    id: 't1',
    title: 'Honda Vario 160 - AB 1234 XY',
    vehicleDetails: 'Skuter matic',
    description: 'Lampu mesin menyala, perlu diagnosa ECU dan sensor terkait.',
    priority: 'HIGH',
    status: 'ANTREAN',
    dueDate: new Date().toISOString(),
  },
  {
    id: 't2',
    title: 'Toyota Avanza - B 1789 CD',
    vehicleDetails: 'Mobil keluarga',
    description: 'Ganti oli mesin dan filter, servis berkala.',
    priority: 'ROUTINE',
    status: 'ANTREAN',
    dueDate: new Date(Date.now() + 86400000).toISOString(),
  },
  {
    id: 't3',
    title: 'Mitsubishi L300 - D 4521 EF',
    vehicleDetails: 'Pick-up',
    description: 'Rotasi ban dan pemeriksaan tekanan ban.',
    priority: 'ROUTINE',
    status: 'ANTREAN',
    dueDate: new Date(Date.now() + 2 * 86400000).toISOString(),
  },
  {
    id: 't4',
    title: 'Isuzu Elf - H 3320 GH',
    vehicleDetails: 'Truk ringan',
    description: 'Penggantian kampas rem depan, pengujian jalan.',
    priority: 'INSPECTION',
    status: 'DIPROSES',
    progress: 60,
    dueDate: new Date(Date.now() + 86400000).toISOString(),
  },
  {
    id: 't5',
    title: 'Hino Dutro - AE 9982 XY',
    vehicleDetails: 'Truk',
    description: 'Pemeriksaan kelistrikan, battery dan alternator.',
    priority: 'INSPECTION',
    status: 'DIPROSES',
    progress: 35,
    dueDate: new Date(Date.now() + 2 * 86400000).toISOString(),
  },
  {
    id: 't6',
    title: 'Suzuki Carry - F 7765 AB',
    vehicleDetails: 'Pick-up',
    description: 'Perbaikan kompresor AC dan pengisian refrigerant.',
    priority: 'ROUTINE',
    status: 'SELESAI',
    completedDate: '2025-10-24',
  },
  {
    id: 't7',
    title: 'Honda Brio - B 2345 XY',
    vehicleDetails: 'Hatchback',
    description: 'Spooring dan balancing selesai, uji jalan OK.',
    priority: 'ROUTINE',
    status: 'SELESAI',
    completedDate: '2025-10-23',
  },
  {
    id: 't8',
    title: 'Yamaha NMAX - AE 5566 ZZ',
    vehicleDetails: 'Skuter',
    description: 'Penggantian selang radiator dan pengecekan pendinginan.',
    priority: 'HIGH',
    status: 'SELESAI',
    completedDate: '2025-10-22',
  },
]
