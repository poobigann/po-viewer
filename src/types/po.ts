export interface LineItem {
  line_no: string;
  part_number: string;
  delivery_date: string;
  quantity: string;
  unit_of_measure: string;
  unit_price: string;
  amount: string;
}

export interface PurchaseOrder {
  id?: string;
  bill_to_instructions: string;
  bill_to_name: string;
  creation_date: string;
  currency: string;
  net_d: string;
  order_number: string;
  ship_to_address: string;
  ship_to_name: string;
  supplier_address: string;
  supplier_name: string;
  total_amount: string;
  tables: LineItem[][];
  received_at?: string;
}
