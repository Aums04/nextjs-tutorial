import Link from 'next/link';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex h-screen flex-col md:flex-row md:overflow-hidden">
      <div className="w-full flex-none md:w-64">
        <div className="flex h-full flex-col px-3 py-4 md:px-2">
          <div className="flex-grow">
            <Link href="/dashboard">Dashboard</Link>
          </div>
          <div className="flex-grow">
            <Link href="/dashboard/invoices">Invoices</Link>
          </div>
          <div className="flex-grow">
            <Link href="/dashboard/customers">Customers</Link>
          </div>
        </div>
      </div>
      <div className="flex-grow p-6 md:overflow-y-auto md:p-12">{children}</div>
    </div>
  );
}