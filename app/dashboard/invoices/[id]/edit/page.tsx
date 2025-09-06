
import { fetchInvoiceById, fetchCustomers } from '@/app/lib/data';
import Form from '@/app/ui/invoices/edit-form';
import { notFound } from 'next/navigation';
 
export default async function Page({ params }: { params: { id: string } }) {
  const id = params.id;
  const [invoice, customers] = await Promise.all([
    fetchInvoiceById(id),
    fetchCustomers(),
  ]);

  if (!invoice) {
    notFound();
  }
 
  return (
    <main>
      <h1 className="text-2xl font-bold">Edit Invoice</h1>
      <Form invoice={invoice} customers={customers} />
    </main>
  );
}
