"use client";
import React, { useState } from "react";
// Badge removed per design: priority badges will no longer be displayed
import { Clock, Check, Printer } from "lucide-react";
import { Button } from "../ui/Button";
import PaymentModal from "../ui/PaymentModal";
import { updateTicketStatus } from "../../app/actions/ticketActions";

export const TaskCard: React.FC<{ ticket: any; showInvoice?: boolean }> = ({
  ticket,
  showInvoice,
}) => {
  const isDone = ticket?.status === "COMPLETED";
  const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);
  const [isUpdating, setIsUpdating] = useState(false);

  const title = `${ticket?.vehicle?.brand || "Unknown"} - ${ticket?.vehicle?.plate || "—"}`;
  const description = ticket?.complaint || "";

  return (
    <div
      className={`p-4 rounded-xl bg-white shadow-sm ${isDone ? "opacity-60" : ""} h-32 flex flex-col justify-between w-full`}
    >
      <div className="flex justify-between items-start">
        <div className="flex-1">
          <h3
            className={`text-sm font-semibold ${isDone ? "line-through text-gray-500" : "text-gray-900"}`}
          >
            {title}
          </h3>
          {description && (
            <p className="text-xs text-slate-500 mt-2 line-clamp-2 overflow-hidden">
              {description}
            </p>
          )}
        </div>
        <div className="text-right text-xs text-slate-500">
          {isDone ? (
            <div className="flex flex-col items-end gap-2">
              <div className="flex items-center gap-2 text-slate-500">
                <Check className="h-4 w-4 text-green-500" />
                Finished:{" "}
                {ticket?.completedAt
                  ? new Date(ticket.completedAt).toLocaleDateString()
                  : "-"}
              </div>
            </div>
          ) : (
            <div className="flex flex-col items-end gap-2">
              {ticket?.status === "IN_PROGRESS" && (
                <div className="text-[11px] text-slate-500 flex items-center gap-1">
                  <Clock className="h-4 w-4" /> In Progress
                </div>
              )}
              {ticket?.createdAt && (
                <div className="text-[11px] text-slate-500">
                  Created: {new Date(ticket.createdAt).toLocaleDateString()}
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Footer: action buttons to move tickets across columns */}
      <div className="mt-3">
        {ticket?.status === "QUEUE" && (
          <Button
            variant="primary"
            className="w-full text-sm px-4 py-1.5 h-auto min-h-0"
            onClick={async () => {
              try {
                setIsUpdating(true);
                await updateTicketStatus(ticket.id, "IN_PROGRESS");
              } finally {
                setIsUpdating(false);
              }
            }}
            disabled={isUpdating}
          >
            {isUpdating ? "Memproses..." : "Mulai Proses"}
          </Button>
        )}

        {ticket?.status === "IN_PROGRESS" && (
          <Button
            variant="primary"
            className={`w-full text-sm px-4 py-1.5 h-auto min-h-0 ${isUpdating ? "opacity-60" : ""}`}
            onClick={async () => {
              try {
                setIsUpdating(true);
                await updateTicketStatus(ticket.id, "COMPLETED");
              } finally {
                setIsUpdating(false);
              }
            }}
            disabled={isUpdating}
          >
            {isUpdating ? "Memproses..." : "Selesaikan"}
          </Button>
        )}

        {ticket?.status === 'COMPLETED' && (
          <div className="mt-2">
            <Button
              variant="ghost"
              className="w-full text-sm px-4 py-1.5 h-auto min-h-0 flex items-center justify-center gap-2"
              onClick={() => setIsPaymentModalOpen(true)}
            >
              <Printer className="h-4 w-4" /> Cetak Invoice
            </Button>
          </div>
        )}
      </div>

      <PaymentModal
        isOpen={isPaymentModalOpen}
        onClose={() => setIsPaymentModalOpen(false)}
        ticket={ticket}
      />
    </div>
  );
};

export default TaskCard;
