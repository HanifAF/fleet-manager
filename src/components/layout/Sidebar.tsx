"use client";
import React, { useState } from "react";
import { Home, FileText, Settings, Plus } from "lucide-react";
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Button } from "../ui/Button";
import { users } from "../../lib/mockData";
import NewServiceModal from '../ui/NewServiceModal'
import CheckoutModal from '../ui/CheckoutModal'

export const Sidebar: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false)
  const [draftData, setDraftData] = useState<any | null>(null)
  const admin = users.find((u) => u.role === "ADMIN_PENERIMAAN");
  const pathname = usePathname()
  const isActive = (path: string) => pathname === path
  return (
    <>
    <aside className="w-64 bg-white border-r border-slate-200 h-screen flex flex-col">
      <div className="px-6 py-6">
        <div className="text-2xl font-bold text-sky-800">FleetManager</div>
        <div className="text-sm text-slate-500">Vehicle Maintenance</div>
        <div className="mt-6">
          <Button className="w-full justify-center" onClick={() => setIsModalOpen(true)}>
            <Plus className="mr-2 h-4 w-4" />
            New Service
          </Button>
        </div>
      </div>

      <nav className="px-4 mt-4 flex-1">
        <ul className="space-y-2">
          <li>
            <Link
              href="/"
              className={`flex items-center gap-3 px-3 py-2 rounded-md ${isActive('/') ? 'text-sky-800 font-semibold bg-sky-50' : 'text-slate-700 hover:bg-slate-50'}`}
            >
              <Home className={`h-5 w-5 ${isActive('/') ? 'text-sky-700' : 'text-slate-500'}`} />
              Service Board
            </Link>
          </li>
          <li>
            <Link
              href="/history"
              className={`flex items-center gap-3 px-3 py-2 rounded-md ${isActive('/history') ? 'text-sky-800 font-semibold bg-sky-50' : 'text-slate-700 hover:bg-slate-50'}`}
            >
              <FileText className={`h-5 w-5 ${isActive('/history') ? 'text-sky-700' : 'text-slate-500'}`} />
              History & Reports
            </Link>
          </li>
        </ul>
      </nav>

      <div className="px-4 py-6 border-t border-slate-100">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-full bg-slate-200 flex items-center justify-center text-slate-700">
            {admin?.name.split(" ")[0][0]}
          </div>
          <div>
            <div className="text-sm font-medium">{admin?.name}</div>
            <div className="text-xs text-slate-500">Settings</div>
          </div>
        </div>
      </div>
    </aside>
    <NewServiceModal
      isOpen={isModalOpen}
      onClose={() => setIsModalOpen(false)}
      onSuccess={(data: any) => {
        // parent receives the plain data object and opens checkout
        setDraftData(data)
        setIsModalOpen(false)
        setIsCheckoutOpen(true)
      }}
    />
    <CheckoutModal isOpen={isCheckoutOpen} draftData={draftData} onClose={() => { setIsCheckoutOpen(false); setDraftData(null); }} />
    </>
  );
};

export default Sidebar;
