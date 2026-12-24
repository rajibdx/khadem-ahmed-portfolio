"use client";

import { AdminCrud } from "@/components/admin/admin-crud";

export default function ClientsAdmin() {
  return <AdminCrud table="clients" title="Client exposure" fields={[
    { name: "name", label: "Organization", required: true },
    { name: "service_type", label: "Service type", required: true },
    { name: "sort_order", label: "Sort order", type: "number", required: true },
  ]} />;
}
