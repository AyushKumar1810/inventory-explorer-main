import { useState, useCallback } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  createSupplier,
  createInventory,
  getSuppliers,
  getInventoryGroupedBySupplier,
  GroupedInventory,
} from "@/api/databaseApi";
import { Supplier } from "@/data/suppliers";
import { Plus, Database, Layers } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const DatabasePage = () => {
  const { toast } = useToast();
  const [suppliers, setSuppliers] = useState<Supplier[]>(getSuppliers());
  const [grouped, setGrouped] = useState<GroupedInventory[]>(getInventoryGroupedBySupplier());

  // Supplier form
  const [supplierName, setSupplierName] = useState("");
  const [supplierCity, setSupplierCity] = useState("");

  // Inventory form
  const [supplierId, setSupplierId] = useState("");
  const [productName, setProductName] = useState("");
  const [quantity, setQuantity] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState("");

  const refreshData = useCallback(() => {
    setSuppliers(getSuppliers());
    setGrouped(getInventoryGroupedBySupplier());
  }, []);

  const handleCreateSupplier = (e: React.FormEvent) => {
    e.preventDefault();
    const result = createSupplier({ name: supplierName, city: supplierCity });
    if (result.success) {
      toast({ title: "Supplier created", description: `${result.data!.name} added successfully.` });
      setSupplierName("");
      setSupplierCity("");
      refreshData();
    } else {
      toast({ title: "Error", description: result.error, variant: "destructive" });
    }
  };

  const handleCreateInventory = (e: React.FormEvent) => {
    e.preventDefault();
    const qty = parseInt(quantity);
    const prc = parseFloat(price);

    if (isNaN(qty) || qty < 0) {
      toast({ title: "Error", description: "Quantity must be ≥ 0", variant: "destructive" });
      return;
    }
    if (isNaN(prc) || prc <= 0) {
      toast({ title: "Error", description: "Price must be > 0", variant: "destructive" });
      return;
    }

    const result = createInventory({
      supplier_id: parseInt(supplierId),
      product_name: productName,
      quantity: qty,
      price: prc,
      category,
    });

    if (result.success) {
      toast({ title: "Inventory added", description: `${result.data!.product_name} added.` });
      setProductName("");
      setQuantity("");
      setPrice("");
      setCategory("");
      setSupplierId("");
      refreshData();
    } else {
      toast({ title: "Error", description: result.error, variant: "destructive" });
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="container max-w-5xl mx-auto py-8 px-4">
        <div className="mb-8">
          <h1 className="text-3xl font-heading font-bold text-foreground mb-1">
            Inventory Database
          </h1>
          <p className="text-muted-foreground">
            Manage suppliers and inventory items
          </p>
        </div>

        <Tabs defaultValue="forms" className="space-y-6">
          <TabsList>
            <TabsTrigger value="forms" className="gap-1.5">
              <Plus className="h-4 w-4" /> Add Data
            </TabsTrigger>
            <TabsTrigger value="grouped" className="gap-1.5">
              <Layers className="h-4 w-4" /> Grouped View
            </TabsTrigger>
          </TabsList>

          {/* Forms Tab */}
          <TabsContent value="forms" className="space-y-6 animate-fade-in">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* POST /supplier */}
              <div className="bg-card rounded-lg border p-5">
                <div className="flex items-center gap-2 mb-4">
                  <Database className="h-5 w-5 text-primary" />
                  <h2 className="text-lg font-heading font-semibold">POST /supplier</h2>
                </div>
                <form onSubmit={handleCreateSupplier} className="space-y-4">
                  <div>
                    <Label htmlFor="s-name">Name</Label>
                    <Input id="s-name" value={supplierName} onChange={(e) => setSupplierName(e.target.value)} placeholder="Supplier name" required />
                  </div>
                  <div>
                    <Label htmlFor="s-city">City</Label>
                    <Input id="s-city" value={supplierCity} onChange={(e) => setSupplierCity(e.target.value)} placeholder="City" required />
                  </div>
                  <Button type="submit" className="w-full">Create Supplier</Button>
                </form>
              </div>

              {/* POST /inventory */}
              <div className="bg-card rounded-lg border p-5">
                <div className="flex items-center gap-2 mb-4">
                  <Database className="h-5 w-5 text-primary" />
                  <h2 className="text-lg font-heading font-semibold">POST /inventory</h2>
                </div>
                <form onSubmit={handleCreateInventory} className="space-y-4">
                  <div>
                    <Label>Supplier</Label>
                    <Select value={supplierId} onValueChange={setSupplierId} required>
                      <SelectTrigger>
                        <SelectValue placeholder="Select supplier" />
                      </SelectTrigger>
                      <SelectContent>
                        {suppliers.map((s) => (
                          <SelectItem key={s.id} value={String(s.id)}>
                            {s.name} ({s.city})
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="p-name">Product Name</Label>
                    <Input id="p-name" value={productName} onChange={(e) => setProductName(e.target.value)} placeholder="Product name" required />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <Label htmlFor="p-qty">Quantity (≥ 0)</Label>
                      <Input id="p-qty" type="number" min="0" value={quantity} onChange={(e) => setQuantity(e.target.value)} placeholder="0" required />
                    </div>
                    <div>
                      <Label htmlFor="p-price">Price (&gt; 0)</Label>
                      <Input id="p-price" type="number" min="0.01" step="0.01" value={price} onChange={(e) => setPrice(e.target.value)} placeholder="0.00" required />
                    </div>
                  </div>
                  <div>
                    <Label htmlFor="p-cat">Category</Label>
                    <Input id="p-cat" value={category} onChange={(e) => setCategory(e.target.value)} placeholder="e.g. Electronics" required />
                  </div>
                  <Button type="submit" className="w-full">Add Inventory</Button>
                </form>
              </div>
            </div>
          </TabsContent>

          {/* Grouped View Tab */}
          <TabsContent value="grouped" className="animate-fade-in">
            <p className="text-sm text-muted-foreground mb-4">
              All inventory grouped by supplier, sorted by total inventory value (quantity × price) descending.
            </p>
            <div className="space-y-4">
              {grouped.map((group) => (
                <div key={group.supplier.id} className="bg-card rounded-lg border overflow-hidden">
                  <div className="px-5 py-4 border-b bg-muted/30 flex items-center justify-between">
                    <div>
                      <h3 className="font-heading font-semibold text-foreground">
                        {group.supplier.name}
                      </h3>
                      <p className="text-sm text-muted-foreground">{group.supplier.city}</p>
                    </div>
                    <Badge variant="outline" className="text-sm font-mono">
                      Total: ${group.totalValue.toFixed(2)}
                    </Badge>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="border-b">
                          <th className="text-left px-4 py-2.5 font-semibold text-muted-foreground">Product</th>
                          <th className="text-left px-4 py-2.5 font-semibold text-muted-foreground">Category</th>
                          <th className="text-right px-4 py-2.5 font-semibold text-muted-foreground">Qty</th>
                          <th className="text-right px-4 py-2.5 font-semibold text-muted-foreground">Price</th>
                          <th className="text-right px-4 py-2.5 font-semibold text-muted-foreground">Value</th>
                        </tr>
                      </thead>
                      <tbody>
                        {group.items.map((item) => (
                          <tr key={item.id} className="border-b last:border-b-0 hover:bg-muted/20 transition-colors">
                            <td className="px-4 py-2.5 font-medium">{item.product_name}</td>
                            <td className="px-4 py-2.5">
                              <Badge variant="secondary">{item.category}</Badge>
                            </td>
                            <td className="px-4 py-2.5 text-right tabular-nums">{item.quantity}</td>
                            <td className="px-4 py-2.5 text-right tabular-nums">${item.price.toFixed(2)}</td>
                            <td className="px-4 py-2.5 text-right tabular-nums font-medium">
                              ${(item.quantity * item.price).toFixed(2)}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default DatabasePage;
