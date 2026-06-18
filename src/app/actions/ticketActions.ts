"use server";

import { revalidatePath } from "next/cache";
import prisma from "../../lib/prisma";

type Result = { success: true } | { error: string };

export async function createServiceTicket(
  input: FormData | Record<string, any>,
): Promise<Result> {
  try {
    const isForm = typeof (input as any).get === "function";
    const get = (k: string) => {
      if (isForm) return String((input as FormData).get(k) || "");
      return String((input as Record<string, any>)[k] ?? "");
    };

    const customerName = get("customerName");
    const whatsapp = get("whatsapp");
    const plate = get("plate");
    const brand = get("brand");
    const mileage = Number(get("mileage") || 0);
    const complaint = get("complaint");

    // generate simple unique invoice
    const invoiceId = `INV-${Date.now()}`;

    // Find or create Customer. Prefer whatsapp when available, fallback to name match.
    let customer = null;
    if (whatsapp) {
      customer = await prisma.customer.findFirst({ where: { whatsapp } });
    }
    if (!customer && customerName) {
      customer = await prisma.customer.findFirst({
        where: { name: customerName },
      });
    }
    if (!customer) {
      customer = await prisma.customer.create({
        data: { name: customerName || "Unknown", whatsapp: whatsapp || null },
      });
    }

    // Upsert vehicle by unique plate
    const vehicle = await prisma.vehicle.upsert({
      where: { plate },
      update: {
        brand: brand || undefined,
        mileageKm: mileage || undefined,
        customerId: customer.id,
      },
      create: {
        plate,
        brand: brand || null,
        mileageKm: mileage || 0,
        customer: { connect: { id: customer.id } },
      },
    });

    // If items were provided (either as JSON in FormData or as an array in the object), parse them now
    let items: Array<any> = [];
    if (isForm) {
      const itemsRaw = (input as FormData).get("items");
      if (itemsRaw) {
        try {
          items = JSON.parse(String(itemsRaw));
        } catch (e) {
          console.warn(
            "createServiceTicket: failed to parse items JSON from FormData",
            e,
          );
        }
      }
    } else {
      items = (input as Record<string, any>).items || [];
    }

    // compute totals if items exist
    let subtotal = 0;
    if (items && items.length > 0) {
      for (const it of items) {
        const qty = Number(it.quantity || it.qty || 1);
        const unitPrice = Number(it.price || it.unitPrice || 0);
        subtotal += unitPrice * qty;
      }
    }
    const tax = Math.round(subtotal * 0.11);
    const total = subtotal + tax;
    const method = isForm
      ? String((input as FormData).get("paymentMethod") || "CASH")
      : String((input as Record<string, any>).paymentMethod || "CASH");

    // Create the service ticket with nested items (and nested payment when items present)
    const ticket = await prisma.serviceTicket.create({
      data: {
        invoiceId,
        status: "QUEUE",
        complaint: complaint || null,
        vehicle: { connect: { id: vehicle.id } },
        items: {
          create: (items || []).map((item: any) => ({
            name: item.name || item.id,
            qty: Number(item.quantity || item.qty || 1),
            unitPrice: String(Number(item.price || item.unitPrice || 0)),
            totalPrice: String(
              Number(item.price || item.unitPrice || 0) *
                Number(item.quantity || item.qty || 1),
            ),
          })),
        },
        ...(items && items.length > 0
          ? {
              payment: {
                create: {
                  subtotal: String(subtotal),
                  tax: String(tax),
                  total: String(total),
                  method,
                },
              },
            }
          : {}),
      },
    });

    // Revalidate dashboard
    try {
      revalidatePath("/");
    } catch (e) {
      // revalidation failure shouldn't break creation
      console.warn("revalidatePath failed", e);
    }

    return { success: true };
  } catch (err: any) {
    console.error("createServiceTicket error", err);
    return { error: (err && err.message) || "Unknown error" };
  }
}

export async function debugAllTickets() {
  try {
    const all = await prisma.serviceTicket.findMany();
    console.log(
      "Semua tiket di database:",
      all.map((t) => ({ id: t.id, status: t.status })),
    );
    return all;
  } catch (err) {
    console.error("debugAllTickets error", err);
    return [];
  }
}

export async function getServiceTickets() {
  try {
    const tickets = await prisma.serviceTicket.findMany({
      where: { status: { not: "ARCHIVED" } },
      include: {
        vehicle: { include: { customer: true } },
        assignedMechanic: true,
        items: true,
        payment: true,
      },
      orderBy: { createdAt: "desc" },
    });
    // Convert Prisma Decimal fields to plain Numbers so data is serializable to Client Components
    return tickets.map((t) => ({
      ...t,
      items: (t.items || []).map((it) => ({
        ...it,
        unitPrice: Number((it as any).unitPrice),
        totalPrice: Number((it as any).totalPrice),
      })),
      payment: t.payment
        ? {
            ...t.payment,
            subtotal: Number((t.payment as any).subtotal),
            tax: Number((t.payment as any).tax),
            total: Number((t.payment as any).total),
          }
        : null,
    }));
  } catch (err) {
    console.error("getServiceTickets error", err);
    return [];
  }
}

export async function updateTicketStatus(
  ticketId: number,
  newStatus: string,
): Promise<Result> {
  try {
    const data: any = { status: newStatus };
    if (newStatus === "COMPLETED") data.completedAt = new Date();

    await prisma.serviceTicket.update({ where: { id: ticketId }, data });

    try {
      revalidatePath("/");
    } catch (e) {
      console.warn("revalidatePath failed", e);
    }

    return { success: true };
  } catch (err: any) {
    console.error("updateTicketStatus error", err);
    return { error: (err && err.message) || "Unknown error" };
  }
}

export async function archiveTicket(
  ticketId: number,
  method?: string,
): Promise<Result> {
  try {
    // Optionally update payment method if provided
    if (method) {
      try {
        await prisma.payment.updateMany({
          where: { serviceTicketId: ticketId },
          data: { method },
        });
      } catch (e) {
        // if payment doesn't exist yet, ignore
        console.warn("archiveTicket: failed to update payment method", e);
      }
    }

    const result = await prisma.serviceTicket.update({
      where: { id: ticketId },
      data: { status: "ARCHIVED" },
    });
    try {
      revalidatePath("/history");
    } catch (e) {
      console.warn("revalidatePath failed", e);
    }
    return { success: true };
  } catch (err: any) {
    console.error("archiveTicket error", err);
    return { error: "Failed to archive ticket" };
  }
}

export async function getHistoryTickets(searchQuery?: string) {
  try {
    const q = searchQuery || "";
    const tickets = await prisma.serviceTicket.findMany({
      where: {
        status: "ARCHIVED",
        OR: [
          { vehicle: { plate: { contains: q } } },
          { vehicle: { customer: { name: { contains: q } } } },
        ],
      },
      include: {
        vehicle: { include: { customer: true } },
        assignedMechanic: true,
        items: true,
        payment: true,
      },
      orderBy: { createdAt: "desc" },
    });

    console.log("getHistoryTickets called with query:", q);
    console.log("getHistoryTickets: rows found:", tickets.length);
    // uncomment to inspect full records (may be large):
    // console.log('getHistoryTickets data:', tickets)

    return tickets.map((t) => ({
      ...t,
      items: (t.items || []).map((it) => ({
        ...it,
        unitPrice: Number((it as any).unitPrice),
        totalPrice: Number((it as any).totalPrice),
      })),
      payment: t.payment
        ? {
            ...t.payment,
            subtotal: Number((t.payment as any).subtotal),
            tax: Number((t.payment as any).tax),
            total: Number((t.payment as any).total),
          }
        : null,
    }));
  } catch (err) {
    console.error("getHistoryTickets error", err);
    return [];
  }
}
