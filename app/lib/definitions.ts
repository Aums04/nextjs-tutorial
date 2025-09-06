
// This file contains type definitions for the data.
// It describes the shape of the data, and what data type each property should accept.
// For example, an invoice should have a customer_id, amount, and status properties.

export type Customer = {
  id: string;
  name: string;
  email: string;
  image_url: string;
};

export type Invoice = {
  id: string;
  customer_id: string;
  amount: number;
  date: string;
  status: 'pending' | 'paid';
};

export type InvoiceForm = {
  id: string;
  customer_id: string;
  amount: number;
  status: 'pending' | 'paid';
};

export type Revenue = {
  month: string;
  revenue: number;
};

export type User = {
  id: string;
  name: string;
  email: string;
  password: string;
};
