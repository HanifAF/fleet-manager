import Topbar from "../components/layout/Topbar";
import KanbanBoard from "../components/dashboard/KanbanBoard";
import { getServiceTickets } from "./actions/ticketActions";

export default async function Page() {
  const tickets = await getServiceTickets()

  return (
    <div className="space-y-6">
      <Topbar />
      <section>
        <KanbanBoard tickets={tickets} />
      </section>
    </div>
  )
}
