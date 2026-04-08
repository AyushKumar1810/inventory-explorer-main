# Zeerostock — Inventory Search & Database Assignment

## Assignment A: Inventory Search API + UI

### Search Logic

The search API (`GET /search`) is implemented in `src/api/searchApi.ts` and supports the following query parameters:

| Parameter   | Description                              |
|-------------|------------------------------------------|
| `q`         | Product name — **case-insensitive partial match** using `String.includes()` |
| `category`  | Exact match against item category (case-insensitive) |
| `minPrice`  | Filters items with `price >= minPrice`   |
| `maxPrice`  | Filters items with `price <= maxPrice`   |

**Behavior:**
- All filters are **optional** and can be **combined** (logical AND).
- If **no filters** are provided, all 15 inventory records are returned.
- Filtering is done by chaining `Array.filter()` calls on the in-memory data source.

**Edge Cases Handled:**
- **Empty search query** → returns all results (no filter applied).
- **Invalid price range** (min > max) → displays an error message and returns no results.
- **No matches** → shows a "No results found" empty state.

### Performance Improvement for Large Datasets

For large datasets, I would implement:
- **Server-side full-text search index** (e.g., PostgreSQL `tsvector`/`tsquery` or Elasticsearch) instead of linear `Array.filter()`, reducing search from O(n) to O(log n) or O(1).
- **Pagination** with `limit`/`offset` to avoid transferring and rendering thousands of records.
- **Debounced search input** to reduce the number of filter operations during typing.

---

## Assignment B: Inventory Database + APIs

### Database Schema

#### Suppliers Table
| Column | Type    | Constraints         |
|--------|---------|---------------------|
| id     | integer | Primary Key, Auto   |
| name   | string  | Required            |
| city   | string  | Required            |

#### Inventory Table
| Column       | Type    | Constraints                        |
|--------------|---------|-------------------------------------|
| id           | integer | Primary Key, Auto                   |
| supplier_id  | integer | Foreign Key → Suppliers(id), Required |
| product_name | string  | Required                            |
| quantity     | integer | Required, ≥ 0                       |
| price        | float   | Required, > 0                       |
| category     | string  | Required                            |

**Relationship:** One supplier → many inventory items (1:N via `supplier_id` foreign key).

### APIs

| Endpoint         | Method | Description                              | Validation                          |
|------------------|--------|------------------------------------------|-------------------------------------|
| `/supplier`      | POST   | Create a new supplier                    | Name and city required              |
| `/inventory`     | POST   | Add an inventory item                    | Valid supplier_id, qty ≥ 0, price > 0 |
| `/inventory`     | GET    | Return all inventory items               | —                                   |

### Required Query

**All inventory grouped by supplier, sorted by total inventory value (quantity × price) descending.**

Implemented in `getInventoryGroupedBySupplier()`:
1. Groups items by `supplier_id` using a `Map`.
2. Calculates `totalValue = Σ(quantity × price)` per supplier.
3. Sorts groups in **descending** order of `totalValue`.

### Why SQL?

I would choose **SQL (PostgreSQL)** for this use case because:
- The data is **relational** (suppliers ↔ inventory with foreign keys).
- SQL enforces **referential integrity** (CASCADE deletes, NOT NULL, CHECK constraints).
- Aggregate queries like `GROUP BY supplier_id ORDER BY SUM(quantity * price)` are native and optimized.

### Indexing / Optimization Suggestion

- Add a **composite index** on `inventory(supplier_id, price)` to speed up the grouped query and price-based filtering.
- For the search feature, add a **GIN index** on `product_name` using `pg_trgm` for fast partial-match text search: `CREATE INDEX idx_product_name_trgm ON inventory USING GIN (product_name gin_trgm_ops);`

---

## Tech Stack

- **Frontend:** React 18 + TypeScript + Tailwind CSS + shadcn/ui
- **Data:** In-memory arrays (15 inventory records, 5 suppliers)
- **APIs:** Simulated as TypeScript functions matching REST conventions
