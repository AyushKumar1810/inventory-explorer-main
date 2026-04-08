export interface InventoryItem {
  id: number;
  supplier_id: number;
  product_name: string;
  quantity: number;
  price: number;
  category: string;
}

export const inventory: InventoryItem[] = [
  { id: 1, supplier_id: 1, product_name: "Resistor Pack 1K", quantity: 500, price: 2.5, category: "Electronics" },
  { id: 2, supplier_id: 1, product_name: "Capacitor 100uF", quantity: 300, price: 1.8, category: "Electronics" },
  { id: 3, supplier_id: 1, product_name: "LED Strip 5m", quantity: 0, price: 12.0, category: "Electronics" },
  { id: 4, supplier_id: 2, product_name: "Steel Rod 10mm", quantity: 150, price: 45.0, category: "Metals" },
  { id: 5, supplier_id: 2, product_name: "Copper Wire 2mm", quantity: 200, price: 30.0, category: "Metals" },
  { id: 6, supplier_id: 2, product_name: "Aluminum Sheet", quantity: 80, price: 65.0, category: "Metals" },
  { id: 7, supplier_id: 3, product_name: "Cotton Fabric Roll", quantity: 100, price: 25.0, category: "Textiles" },
  { id: 8, supplier_id: 3, product_name: "Polyester Blend", quantity: 60, price: 18.0, category: "Textiles" },
  { id: 9, supplier_id: 4, product_name: "Sodium Hydroxide 5kg", quantity: 40, price: 55.0, category: "Chemicals" },
  { id: 10, supplier_id: 4, product_name: "Ethanol 99%", quantity: 25, price: 80.0, category: "Chemicals" },
  { id: 11, supplier_id: 4, product_name: "Acetic Acid 1L", quantity: 90, price: 15.0, category: "Chemicals" },
  { id: 12, supplier_id: 5, product_name: "PVC Pipe 4inch", quantity: 200, price: 8.5, category: "Plastics" },
  { id: 13, supplier_id: 5, product_name: "HDPE Granules 25kg", quantity: 50, price: 120.0, category: "Plastics" },
  { id: 14, supplier_id: 5, product_name: "Polypropylene Sheet", quantity: 70, price: 35.0, category: "Plastics" },
  { id: 15, supplier_id: 3, product_name: "Silk Fabric Premium", quantity: 30, price: 150.0, category: "Textiles" },
];

export const categories = [...new Set(inventory.map((item) => item.category))];
