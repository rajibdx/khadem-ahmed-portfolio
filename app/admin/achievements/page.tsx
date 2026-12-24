"use client";

import { AdminCrud } from "@/components/admin/admin-crud";

export default function AchievementsAdmin() {
  return <AdminCrud table="achievements" title="Impact highlights" fields={[
    { name: "title", label: "Title", required: true },
    { name: "description", label: "Description", type: "textarea" },
    { name: "metric", label: "Metric" },
    { name: "icon", label: "Icon name" },
    { name: "sort_order", label: "Sort order", type: "number", required: true },
  ]} />;
}
