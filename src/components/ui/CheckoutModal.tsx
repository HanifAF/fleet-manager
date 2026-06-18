"use client";
import React, { useState } from "react";
import { X, Wrench, Trash, Printer } from "lucide-react";
import { createServiceTicket, archiveTicket } from "../../app/actions/ticketActions";

type Props = {
  isOpen: boolean;
  onClose: () => void;
  draftData?: any;
  ticket?: any;
};

const formatIDR = (v: number) =>
  v.toLocaleString("id-ID", { style: "currency", currency: "IDR" });

// Mock catalog of available parts/services
const ITEM_CATALOG = [
  { id: "OIL-5W30", name: "Synthetic Engine Oil", price: 120000, type: "part" },
  { id: "BP-100", name: "Front Brake Pads", price: 350000, type: "part" },
  {
    id: "LABOR-01",
    name: "Jasa Servis Ringan",
    price: 180000,
    type: "service",
  },
];

type CatalogItem = (typeof ITEM_CATALOG)[number];
export const CheckoutModal: React.FC<Props> = ({
  isOpen,
  onClose,
  draftData,
  ticket,
}) => {
  const [isPending, setIsPending] = useState(false);
  const [selectedItems, setSelectedItems] = useState<any[]>([]);
  const [pickId, setPickId] = useState<string>(ITEM_CATALOG[0].id);
  const [pickQty, setPickQty] = useState<number>(1);
  if (!isOpen) return null;
  const subtotalParts = selectedItems
    .filter((i: any) => i.type === "part")
    .reduce((sum: number, i: any) => sum + i.price * i.qty, 0);
  const subtotalLabor = selectedItems
    .filter((i: any) => i.type === "service")
    .reduce((sum: number, i: any) => sum + i.price * i.qty, 0);
  const ppn = (subtotalParts + subtotalLabor) * 0.11;
  const totalTagihan = subtotalParts + subtotalLabor + ppn;

  const handleAddItem = () => {
    const catalog = ITEM_CATALOG.find((c) => c.id === pickId);
    if (!catalog) return;
    setSelectedItems((s) => {
      const exists = s.find((x) => x.id === catalog.id);
      if (exists) {
        return s.map((x) =>
          x.id === catalog.id ? { ...x, qty: x.qty + pickQty } : x,
        );
      }
      return [
        ...s,
        {
          id: catalog.id,
          name: catalog.name,
          price: catalog.price,
          qty: pickQty,
          type: catalog.type,
        },
      ];
    });
  };

  const handleRemoveItem = (id: string) =>
    setSelectedItems((s) => s.filter((x) => x.id !== id));

  const handleQtyChange = (id: string, qty: number) =>
    setSelectedItems((s) => s.map((x) => (x.id === id ? { ...x, qty } : x)));

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 backdrop-blur-sm p-4 sm:p-6">
      <div className="bg-slate-50 w-full max-w-6xl rounded-xl shadow-2xl flex flex-col max-h-[95vh] overflow-hidden">
        <div className="bg-white p-6 border-b">
          <div className="flex items-start">
            <div className="flex-1">
              <h2 className="text-3xl font-bold text-gray-900">
                Checkout / Invoice
              </h2>
              <div className="mt-2 flex items-center gap-3 text-sm text-gray-600">
                <div>INV-2026-06-8472</div>
                <div className="bg-gray-200 text-gray-700 rounded-full px-3 py-1 text-xs font-medium">
                  In Progress
                </div>
              </div>
            </div>
            <div>
              <button
                type="button"
                onClick={() => onClose()}
                className="text-slate-600 hover:text-slate-800"
              >
                <X className="h-6 w-6" />
              </button>
            </div>
          </div>
        </div>

        <div className="overflow-y-auto p-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 space-y-6">
              {/* Card 1: Detail Kendaraan */}
              <div className="bg-white rounded-xl p-6 border">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <div className="text-xs text-gray-500">Plat Nomor</div>
                    <div className="text-lg font-bold text-gray-900">
                      {draftData?.plate || "-"}
                    </div>
                  </div>
                  <div>
                    <div className="text-xs text-gray-500">Merk / Model</div>
                    <div className="text-sm text-gray-900">
                      {draftData?.brand || "-"}
                    </div>
                  </div>
                  <div>
                    <div className="text-xs text-gray-500">Jumlah KM</div>
                    <div className="text-sm text-gray-900">
                      {draftData?.mileage ? `${draftData.mileage} km` : "-"}
                    </div>
                  </div>
                  <div>
                    <div className="text-xs text-gray-500">Nama Mekanik</div>
                    <select className="appearance-none bg-gray-50 border border-gray-300 rounded-lg px-3 py-2 w-full focus:ring-blue-500 font-medium">
                      <option>Pilih Mekanik</option>
                      <option>Ahmad</option>
                      <option>Budi Santoso</option>
                      <option>Cecep</option>
                      <option>Dodi</option>
                    </select>
                  </div>
                  {/* Bagian Keluhan / Masalah */}
                  <div className="mt-6 pt-4 border-t border-gray-200">
                    <span className="block text-sm text-gray-500 mb-1">
                      Keluhan / Masalah
                    </span>
                    <p className="font-medium text-gray-900">
                      {draftData?.complaint || "-"}
                    </p>
                  </div>
                </div>
              </div>

              {/* Card 2: Parts & Services */}
              <div className="bg-white rounded-xl border overflow-hidden">
                <div className="p-4 flex items-center justify-between border-b">
                  <div className="flex items-center gap-2 text-gray-800 font-semibold">
                    <Wrench className="h-5 w-5" /> Parts & Services
                  </div>
                </div>
                <div className="p-4">
                  <div className="flex items-center gap-2 mb-3">
                    <select
                      value={pickId}
                      onChange={(e) => setPickId(e.target.value)}
                      className="flex-1 border rounded-lg px-3 py-2 bg-white"
                    >
                      {ITEM_CATALOG.map((c) => (
                        <option key={c.id} value={c.id}>
                          {c.name} — {formatIDR(c.price)}
                        </option>
                      ))}
                    </select>
                    <input
                      type="number"
                      min={1}
                      value={pickQty}
                      onChange={(e) =>
                        setPickQty(Math.max(1, Number(e.target.value || 1)))
                      }
                      className="w-24 border rounded-lg px-2 py-2"
                    />
                    <button
                      type="button"
                      onClick={handleAddItem}
                      className="bg-sky-700 text-white px-3 py-2 rounded-lg"
                    >
                      Add
                    </button>
                  </div>

                  <div className="space-y-3">
                    {selectedItems.map((it) => (
                      <div
                        key={it.id}
                        className="grid grid-cols-12 gap-4 items-center"
                      >
                        <div className="col-span-5">
                          <div className="font-medium">{it.name}</div>
                          <div className="text-xs text-gray-500">
                            Part #{it.id}
                          </div>
                        </div>
                        <div className="col-span-2">
                          <input
                            type="number"
                            value={it.qty}
                            min={1}
                            onChange={(e) =>
                              handleQtyChange(
                                it.id,
                                Math.max(1, Number(e.target.value || 1)),
                              )
                            }
                            className="w-full border border-gray-200 rounded-md px-2 py-1 text-sm"
                          />
                        </div>
                        <div className="col-span-2 text-sm text-gray-700">
                          {formatIDR(it.price)}
                        </div>
                        <div className="col-span-2 text-sm font-medium">
                          {formatIDR(it.price * it.qty)}
                        </div>
                        <div className="col-span-1 text-right">
                          <button
                            type="button"
                            onClick={() => handleRemoveItem(it.id)}
                            className="text-red-500"
                          >
                            <Trash className="h-4 w-4" />
                          </button>
                        </div>
                      </div>
                    ))}
                    {selectedItems.length === 0 && (
                      <div className="text-sm text-gray-500">
                        Tidak ada item ditambahkan.
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-1">
              {/* Card 3: Payment Summary */}
              <div className="bg-white rounded-xl p-6 border">
                <h4 className="text-lg font-semibold text-gray-900 mb-4">
                  Payment Summary
                </h4>
                <div className="space-y-3 text-gray-600">
                  <div className="flex justify-between">
                    <div>Subtotal (Sparepart)</div>
                    <div>Rp {subtotalParts.toLocaleString("id-ID")}</div>
                  </div>
                  <div className="flex justify-between">
                    <div>Subtotal (Jasa)</div>
                    <div>Rp {subtotalLabor.toLocaleString("id-ID")}</div>
                  </div>
                  <div className="flex justify-between">
                    <div>PPN (11%)</div>
                    <div>Rp {Math.round(ppn).toLocaleString("id-ID")}</div>
                  </div>
                  <div className="border-t mt-3 pt-3 flex justify-between items-end">
                    <div className="text-sm text-gray-600">TOTAL TAGIHAN</div>
                    <div className="text-2xl font-bold text-blue-900">
                      Rp {Math.round(totalTagihan).toLocaleString("id-ID")}
                    </div>
                  </div>
                </div>
                <div className="mt-6 space-y-3">
                  <button
                    type="button"
                    onClick={async () => {
                      // consolidated handler for confirmation
                      const handleKonfirmasi = async () => {
                        // If this modal is showing a completed ticket, confirm payment + print + archive
                        if (ticket?.id && ticket?.status === 'COMPLETED') {
                          setIsPending(true)
                          try {
                            window.print()
                            console.log('About to archive ticket id:', ticket.id)
                            const res = await archiveTicket(ticket.id)
                            console.log('Archive result for', ticket.id, res)
                          } catch (err) {
                            console.error('Gagal mengarsipkan tiket:', err)
                            alert('Gagal mengarsipkan tiket')
                          } finally {
                            setIsPending(false)
                            onClose()
                          }
                          return
                        }

                        // Otherwise create new ticket
                        setIsPending(true)
                        try {
                          const payload: any = {
                            ...(draftData || {}),
                            items: selectedItems.map((i: any) => ({
                              id: i.id,
                              name: i.name,
                              price: i.price,
                              quantity: i.qty,
                              type: i.type,
                            })),
                            totals: {
                              subtotalParts,
                              subtotalLabor,
                              ppn,
                              total: totalTagihan,
                            },
                          }

                          const res = await createServiceTicket(payload as any)
                          if ((res as any).success) {
                            onClose()
                          } else {
                            alert('Gagal menyimpan: ' + ((res as any).error || 'Unknown'))
                          }
                        } catch (err) {
                          console.error(err)
                          alert('Terjadi kesalahan saat menyimpan')
                        } finally {
                          setIsPending(false)
                        }
                      }

                      await handleKonfirmasi()
                    }}
                    className="w-full bg-blue-900 text-white py-3 rounded-lg font-bold flex justify-center items-center gap-2 disabled:opacity-50"
                    disabled={isPending}
                  >
                    <Printer className="h-5 w-5" />{' '}
                    {ticket?.status === 'COMPLETED' ? 'Konfirmasi Pembayaran & Cetak' : (isPending ? 'Menyimpan...' : 'Simpan & Cetak')}
                  </button>
                  <button
                    type="button"
                    onClick={() => onClose()}
                    className="w-full border-2 border-gray-300 text-gray-700 py-3 rounded-lg font-bold hover:bg-gray-50"
                  >
                    Batal
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CheckoutModal;
