
import { invoices, customers, revenue, users } from './placeholder-data';
import { unstable_noStore as noStore } from 'next/cache';

const ITEMS_PER_PAGE = 6;

export async function fetchRevenue() {
  noStore();
  return revenue;
}

export async function fetchInvoices(query: string, currentPage: number) {
  noStore();
  const offset = (currentPage - 1) * ITEMS_PER_PAGE;

  const filteredInvoices = invoices.filter(
    (invoice) =>
      invoice.customer_id.toLowerCase().includes(query.toLowerCase()) ||
      invoice.status.toLowerCase().includes(query.toLowerCase())
  );

  return filteredInvoices.slice(offset, offset + ITEMS_PER_PAGE);
}

export async function fetchInvoicesPages(query: string) {
  noStore();
  const filteredInvoices = invoices.filter(
    (invoice) =>
      invoice.customer_id.toLowerCase().includes(query.toLowerCase()) ||
      invoice.status.toLowerCase().includes(query.toLowerCase())
  );

  return Math.ceil(filteredInvoices.length / ITEMS_PER_PAGE);
}

export async function fetchInvoiceById(id: string) {
  noStore();
  return invoices.find((invoice) => invoice.customer_id === id);
}

export async function fetchCustomers() {
  noStore();
  return customers;
}

export async function fetchUser(email: string) {
  noStore();
  return users.find((user) => user.email === email);
}
