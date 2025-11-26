// src/inventory/InventoryPage.js
import React, { useState } from "react";
// import BackendTable from "./BackedTable";
import FormData from "./Formdata";

export default function InventoryPage() {
  const [editing, setEditing] = useState(null);
  const [refreshKey, setRefreshKey] = useState(0);

  function handleSaved() {
    setEditing(null);
    setRefreshKey(k => k + 1); // trigger table refresh
  }

  return (
    <>
      {/* <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
        <div style={{ flex: 1, minWidth: 480 }}>
          <BackendTable onEdit={(item) => setEditing(item)} refreshKey={refreshKey} />
        </div> */}

        <div style={{ width: 360 }}>
          <FormData
            initial={editing}
            onSaved={() => {
              handleSaved();
            }}
            onCancel={() => setEditing(null)}
          />
        </div>
      {/* </div> */}
    </>
  );
}
