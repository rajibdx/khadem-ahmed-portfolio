"use client";

import { AdminCrud } from "@/components/admin/admin-crud";

export default function EducationAdmin() {
  return (
    <div className="space-y-12">
      <AdminCrud table="education" title="Education" fields={[
        { name: "institution", label: "Institution", required: true },
        { name: "degree", label: "Degree", required: true },
        { name: "field", label: "Field" },
        { name: "start_year", label: "Start year" },
        { name: "end_year", label: "End year" },
        { name: "cgpa", label: "CGPA / result" },
        { name: "note", label: "Note" },
        { name: "sort_order", label: "Sort order", type: "number", required: true },
      ]} />
      <AdminCrud table="trainings" title="Training" fields={[
        { name: "title", label: "Title", required: true },
        { name: "provider", label: "Provider" },
        { name: "note", label: "Note" },
        { name: "sort_order", label: "Sort order", type: "number", required: true },
      ]} />
      <AdminCrud table="memberships" title="Memberships" fields={[
        { name: "body", label: "Membership", required: true },
        { name: "sort_order", label: "Sort order", type: "number", required: true },
      ]} />
    </div>
  );
}
