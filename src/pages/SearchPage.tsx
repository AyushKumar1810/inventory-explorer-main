import { useState, useMemo } from "react";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { searchInventory, SearchParams } from "@/api/searchApi";
import { categories } from "@/data/inventory";
import { Search, PackageOpen } from "lucide-react";

const SearchPage = () => {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");

  const priceError = useMemo(() => {
    const min = parseFloat(minPrice);
    const max = parseFloat(maxPrice);
    if (!isNaN(min) && !isNaN(max) && min > max) {
      return "Min price cannot be greater than max price";
    }
    return null;
  }, [minPrice, maxPrice]);

  const results = useMemo(() => {
    if (priceError) return [];
    const params: SearchParams = {
      q: query,
      category,
      minPrice: minPrice ? parseFloat(minPrice) : undefined,
      maxPrice: maxPrice ? parseFloat(maxPrice) : undefined,
    };
    return searchInventory(params);
  }, [query, category, minPrice, maxPrice, priceError]);

  return (
    <div className="min-h-screen bg-background">
      <div className="container max-w-5xl mx-auto py-8 px-4">
        <div className="mb-8">
          <h1 className="text-3xl font-heading font-bold text-foreground mb-1">
            Inventory Search
          </h1>
          <p className="text-muted-foreground">
            Search surplus inventory across multiple suppliers
          </p>
        </div>

        {/* Filters */}
        <div className="bg-card rounded-lg border p-5 mb-6 animate-fade-in">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {/* Search Input */}
            <div className="sm:col-span-2 lg:col-span-1">
              <Label htmlFor="search-query" className="text-sm font-medium mb-1.5 block">
                Product Name
              </Label>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  id="search-query"
                  placeholder="Search products..."
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  className="pl-9"
                />
              </div>
            </div>

            {/* Category Dropdown */}
            <div>
              <Label className="text-sm font-medium mb-1.5 block">Category</Label>
              <Select value={category} onValueChange={setCategory}>
                <SelectTrigger>
                  <SelectValue placeholder="All Categories" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Categories</SelectItem>
                  {categories.map((cat) => (
                    <SelectItem key={cat} value={cat.toLowerCase()}>
                      {cat}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Min Price */}
            <div>
              <Label htmlFor="min-price" className="text-sm font-medium mb-1.5 block">
                Min Price ($)
              </Label>
              <Input
                id="min-price"
                type="number"
                min="0"
                step="0.01"
                placeholder="0.00"
                value={minPrice}
                onChange={(e) => setMinPrice(e.target.value)}
              />
            </div>

            {/* Max Price */}
            <div>
              <Label htmlFor="max-price" className="text-sm font-medium mb-1.5 block">
                Max Price ($)
              </Label>
              <Input
                id="max-price"
                type="number"
                min="0"
                step="0.01"
                placeholder="999.99"
                value={maxPrice}
                onChange={(e) => setMaxPrice(e.target.value)}
              />
            </div>
          </div>

          {priceError && (
            <p className="text-destructive text-sm mt-3">{priceError}</p>
          )}
        </div>

        {/* Results Count */}
        <div className="flex items-center justify-between mb-4">
          <p className="text-sm text-muted-foreground">
            {results.length} result{results.length !== 1 ? "s" : ""} found
          </p>
        </div>

        {/* Results Table */}
        {results.length > 0 ? (
          <div className="bg-card rounded-lg border overflow-hidden animate-fade-in">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b bg-muted/50">
                    <th className="text-left px-4 py-3 font-semibold text-foreground">ID</th>
                    <th className="text-left px-4 py-3 font-semibold text-foreground">Product Name</th>
                    <th className="text-left px-4 py-3 font-semibold text-foreground">Category</th>
                    <th className="text-right px-4 py-3 font-semibold text-foreground">Quantity</th>
                    <th className="text-right px-4 py-3 font-semibold text-foreground">Price ($)</th>
                  </tr>
                </thead>
                <tbody>
                  {results.map((item) => (
                    <tr key={item.id} className="border-b last:border-b-0 hover:bg-muted/30 transition-colors">
                      <td className="px-4 py-3 text-muted-foreground">{item.id}</td>
                      <td className="px-4 py-3 font-medium text-foreground">{item.product_name}</td>
                      <td className="px-4 py-3">
                        <Badge variant="secondary">{item.category}</Badge>
                      </td>
                      <td className="px-4 py-3 text-right tabular-nums">
                        {item.quantity === 0 ? (
                          <span className="text-destructive font-medium">Out of stock</span>
                        ) : (
                          item.quantity
                        )}
                      </td>
                      <td className="px-4 py-3 text-right tabular-nums font-medium">
                        ${item.price.toFixed(2)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ) : (
          <div className="bg-card rounded-lg border p-12 text-center animate-fade-in">
            <PackageOpen className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-heading font-semibold text-foreground mb-1">
              No results found
            </h3>
            <p className="text-muted-foreground text-sm">
              {priceError
                ? "Please fix the invalid price range."
                : "Try adjusting your search filters."}
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default SearchPage;
