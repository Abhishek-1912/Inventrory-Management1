// src/inventory/Dashboard.js
import React, { useEffect, useState } from "react";
import { getList } from "../Inventory/Api";


function Dashboard({ defaultLowStock = 20 }) {
  const [items, setItems] = useState([]);
  const [catCounts, setCatCounts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [lowStockThreshold, setLowStockThreshold] = useState(defaultLowStock);
  const [error, setError] = useState(null);

  useEffect(() => {
    let mounted = true;
    async function load() {
      setLoading(true);
      setError(null);
      try {
       const res = await getList();
        const data = res.data;

        if (!mounted) return;
        setItems(data);


        // derive categories from items
              const map = new Map();
              data.forEach(it => {
  const c = (it.category || "Uncategorized").trim();
  map.set(c, (map.get(c) || 0) + 1);
                  });
          setCatCounts(Array.from(map.entries()).map(([category, count]) => ({ category, count })));

      } catch (err) {
        if (!mounted) return;
        setError(err.message || "Failed to load");
      } finally {
        if (mounted) setLoading(false);
      }
    }
    load();
    return () => { mounted = false; };
  }, []);

  const totalItems = items.length;
  const totalStock = items.reduce((s, it) => s + (Number(it.stock ?? it.Stock ?? 0) || 0), 0);
  const lowStock = items.filter(it => (Number(it.stock ?? it.Stock ?? 0) || 0) <= lowStockThreshold);

  return (
    <section>
      <h2>Dashboard</h2>
      {loading && <div>Loading...</div>}
      {error && <div style={{ color: "red" }}>{error}</div>}

      {!loading && !error && (
        <>
          <div style={{ display: "flex", gap: 12, marginBottom: 12 }}>
            <div className="card"><h3>Total Items</h3><div style={{ fontSize: 20 }}>{totalItems}</div></div>
            <div className="card"><h3>Total Stock</h3><div style={{ fontSize: 20 }}>{totalStock}</div></div>
            <div className="card"><h3>Low Stock (≤ {lowStockThreshold})</h3><div style={{ fontSize: 20 }}>{lowStock.length}</div></div>
          </div>

          <div style={{ marginBottom: 12 }}>
            <label>Low-stock threshold: </label>
            <input type="number" value={lowStockThreshold} onChange={(e) => setLowStockThreshold(Number(e.target.value))} />
          </div>

          <div className="panel-row">
            <div className="panel">
              <h3>Low-stock Items</h3>
              <div className="panel-body">
                {lowStock.length === 0 ? "No items." : <ul>{lowStock.map(it => <li key={it.id}>{it.productName ?? it.productname} — {(it.stock ?? it.Stock)}</li>)}</ul>}
              </div>
            </div>

            <div className="panel">
              <h3>Categories</h3>
              <div className="panel-body">
                {catCounts.length === 0 ? "No categories" : <ul>{catCounts.map(c => <li key={c.category}>{c.category} — {c.count}</li>)}</ul>}
              </div>
            </div>
            <div className="panel">
              <h3>Categories</h3>
              <div className="panel-body">
                {catCounts.length === 0 ? "No categories" : <ul>{catCounts.map(c => <li key={c.category}>{c.category} — {c.count}</li>)}</ul>}
              </div>
            </div>
          </div>
        </>
      )}
    </section>
  );
}

export default Dashboard