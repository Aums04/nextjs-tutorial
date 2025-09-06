
import { fetchCustomers } from '@/app/lib/data';
import Form from '@/app/ui/invoices/create-form';
 
export default async function Page() {
  const customers = await fetchCustomers();
 
  return (
    <main>
      <h1 className="text-2xl font-bold">Create Invoice</h1>
      <Form customers={customers} />
    </main>
  );
}
