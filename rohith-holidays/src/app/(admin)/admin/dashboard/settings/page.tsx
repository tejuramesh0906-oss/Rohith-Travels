"use client";

import { SettingsForm } from "@/components/admin/SettingsForm";

export default function AdminSettingsPage() {
  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div>
        <h1 className="font-heading font-bold text-display-sm text-neutral-900">Settings</h1>
        <p className="text-body text-neutral-500 mt-1">Configure your agency details and preferences</p>
      </div>

      <SettingsForm />
    </div>
  );
}