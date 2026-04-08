import { Supplier, suppliers as initialSuppliers } from "@/data/suppliers";
import { InventoryItem, inventory as initialInventory } from "@/data/inventory";

// In-memory database simulation
let suppliersDb: Supplier[] = [...initialSuppliers];
let inventoryDb: InventoryItem[] = [...initialInventory];
let nextSupplierId = suppliersDb.length + 1;
let nextInventoryId = inventoryDb.length + 1;

/** POST /supplier — Create a new supplier */
export function createSupplier(data: { name: string; city: string }): { success: boolean; data?: Supplier; error?: string } {
  if (!data.name || data.name.trim() === "") {
    return { success: false, error: "Supplier name is required" };
  }
  if (!data.city || data.city.trim() === "") {
    return { success: false, error: "City is required" };
  }
  const supplier: Supplier = {
    id: nextSupplierId++,
    name: data.name.trim(),
    city: data.city.trim(),
  };
  suppliersDb.push(supplier);
  return { success: true, data: supplier };
}

/** POST /inventory — Create a new inventory item */
export function createInventory(data: {
  supplier_id: number;
  product_name: string;
  quantity: number;
  price: number;
  category: string;
}): { success: boolean; data?: InventoryItem; error?: string } {
  // Validate supplier exists
  const supplierExists = suppliersDb.find((s) => s.id === data.supplier_id);
  if (!supplierExists) {
    return { success: false, error: "Invalid supplier_id: supplier does not exist" };
  }
  if (!data.product_name || data.product_name.trim() === "") {
    return { success: false, error: "Product name is required" };
  }
  if (data.quantity < 0) {
    return { success: false, error: "Quantity must be ≥ 0" };
  }
  if (data.price <= 0) {
    return { success: false, error: "Price must be > 0" };
  }

  const item: InventoryItem = {
    id: nextInventoryId++,
    supplier_id: data.supplier_id,
    product_name: data.product_name.trim(),
    quantity: data.quantity,
    price: data.price,
    category: data.category.trim(),
  };
  inventoryDb.push(item);
  return { success: true, data: item };
}

/** GET /inventory — Return all inventory */
export function getInventory(): InventoryItem[] {
  return [...inventoryDb];
}

/** Get all suppliers */
export function getSuppliers(): Supplier[] {
  return [...suppliersDb];
}

/** 
 * Required Query: All inventory grouped by supplier,
 * sorted by total inventory value (quantity × price) descending
 */
export interface GroupedInventory {
  supplier: Supplier;
  items: InventoryItem[];
  totalValue: number;
}

export function getInventoryGroupedBySupplier(): GroupedInventory[] {
  const grouped: Map<number, GroupedInventory> = new Map();

  for (const item of inventoryDb) {
    const supplier = suppliersDb.find((s) => s.id === item.supplier_id);
    if (!supplier) continue;

    if (!grouped.has(supplier.id)) {
      grouped.set(supplier.id, {
        supplier,
        items: [],
        totalValue: 0,
      });
    }

    const group = grouped.get(supplier.id)!;
    group.items.push(item);
    group.totalValue += item.quantity * item.price;
  }

  // Sort by total inventory value descending
  return Array.from(grouped.values()).sort((a, b) => b.totalValue - a.totalValue);
}
