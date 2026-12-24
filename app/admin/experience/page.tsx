"use client";

import { AdminCrud } from "@/components/admin/admin-crud";

export default function ExperienceAdmin() {
  return <AdminCrud table="experiences" title="Career timeline" fields={[
    { name: "company", label: "Company", required: true },
    { name: "role", label: "Role", required: true },
    { name: "start_date", label: "Start date", required: true },
    { name: "end_date", label: "End date" },
    { name: "is_current", label: "Current role", type: "boolean" },
    { name: "location", label: "Location" },
    { name: "bullets", label: "Responsibilities (one per line)", type: "array" },
    { name: "sort_order", label: "Sort order", type: "number", required: true },
  ]} />;
}
