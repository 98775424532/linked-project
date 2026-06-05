// Future Backend Integration:
// These are placeholder functions for the future Python FastAPI backend.
// Use these services to connect the frontend to the backend APIs.

export const createSalesOrder = async (data: any) => {
  // POST /api/sales
  console.log('createSalesOrder called', data);
  return { success: true, data };
};

export const fetchSalesOrders = async () => {
  // GET /api/sales
  console.log('fetchSalesOrders called');
  return { success: true, data: [] };
};

export const updateSalesStatus = async (id: string, status: string) => {
  // PUT /api/sales/:id
  console.log('updateSalesStatus called', id, status);
  return { success: true };
};

export const createCustomer = async (data: any) => {
  // POST /api/customers
  console.log('createCustomer called', data);
  return { success: true, data };
};

export const fetchCustomerDetails = async (id: string) => {
  // GET /api/customers/:id
  console.log('fetchCustomerDetails called', id);
  return { success: true, data: null };
};

export const createInvoice = async (data: any) => {
  // POST /api/invoices/create
  console.log('createInvoice called', data);
  return { success: true };
};

export const uploadSalesDocument = async (id: string, file: File) => {
  // POST /api/documents/upload
  console.log('uploadSalesDocument called', id, file.name);
  return { success: true };
};

export const processPayment = async (data: any) => {
  // POST /api/payments/process
  console.log('processPayment called', data);
  return { success: true };
};

export const updateInventoryAfterSale = async (data: any) => {
  // POST /api/inventory/reduce-stock
  console.log('updateInventoryAfterSale called', data);
  return { success: true };
};

export const createDeliveryEntry = async (data: any) => {
  // POST /api/delivery/create
  console.log('createDeliveryEntry called', data);
  return { success: true };
};
