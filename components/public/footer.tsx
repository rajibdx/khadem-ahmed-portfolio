import { ExternalLink, Mail, Phone } from "lucide-react";

export function Footer() {
  return (
    <footer className="no-print border-t py-10" style={{ borderColor: "var(--line)" }}>
      <div className="container-shell flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="font-bold">Khadem Ahmed</p>
          <p className="mt-1 text-sm" style={{ color: "var(--muted)" }}>Risk · Audit · Compliance · Governance</p>
        </div>
        <div className="flex items-center gap-3">
          <a href="mailto:khadem.ahmed@gmail.com" aria-label="Email" className="grid h-10 w-10 place-items-center rounded-full border" style={{ borderColor: "var(--line)" }}><Mail size={17} /></a>
          <a href="tel:+881718369284" aria-label="Phone" className="grid h-10 w-10 place-items-center rounded-full border" style={{ borderColor: "var(--line)" }}><Phone size={17} /></a>
          <a href="https://www.linkedin.com/in/khadem-ahmed/" target="_blank" rel="noreferrer" aria-label="LinkedIn" className="grid h-10 w-10 place-items-center rounded-full border" style={{ borderColor: "var(--line)" }}><ExternalLink size={17} /></a>
        </div>
      </div>
    </footer>
  );
}
