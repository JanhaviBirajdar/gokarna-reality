import React from 'react';
import type { Metadata } from 'next';
import { AdminDashboardClient } from '@/components/AdminDashboardClient';

export const metadata: Metadata = {
  title: 'Admin Panel',
  robots: { index: false, follow: false },
};

export default function AdminPage() {
  return (
    <div className="py-10 sm:py-14 bg-ivory-100 min-h-[75vh]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AdminDashboardClient />
      </div>
    </div>
  );
}

