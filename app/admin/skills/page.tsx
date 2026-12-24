"use client";

import { AdminCrud } from "@/components/admin/admin-crud";

export default function SkillsAdmin() {
  return <AdminCrud table="competencies" title="Core competencies" fields={[
    { name: "title", label: "Title", required: true },
    { name: "description", label: "Description", type: "textarea" },
    { name: "icon", label: "Icon name" },
    { name: "sort_order", label: "Sort order", type: "number", required: true },
  ]} />;
}
