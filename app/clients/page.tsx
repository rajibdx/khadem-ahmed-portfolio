import { clients } from "@/lib/portfolio-data";

export default function ClientsPage() {
  const groups = [...new Set(clients.map((client) => client.service_type))];
  return (
    <div className="container-shell py-16">
      <p className="section-kicker">Client exposure</p><h1 className="heading mt-4 max-w-3xl text-5xl font-semibold">Audit and advisory experience across leading organizations</h1>
      <div className="mt-10 space-y-8">{groups.map((group) => <section key={group}><h2 className="text-xl font-bold">{group}</h2><div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{clients.filter((client) => client.service_type === group).map((client) => <article key={client.id} className="surface rounded-xl px-5 py-4 text-sm font-semibold">{client.name}</article>)}</div></section>)}</div>
    </div>
  );
}
