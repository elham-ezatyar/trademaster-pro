import { useState } from "react";

export default function Inventory() {
  const emptyForm = {
    productName: "",
    productCode: "",
    quantity: "",
    reorderLevel: "",
    unitCost: "",
    warehouse: "",
  };

  const [inventory, setInventory] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [showForm, setShowForm] = useState(false);
  const [search, setSearch] = useState("");
  const [editingId, setEditingId] = useState(null);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const item = {
      ...form,
      id: editingId ?? Date.now(),
      quantity: Number(form.quantity),
      reorderLevel: Number(form.reorderLevel),
      unitCost: Number(form.unitCost),
    };

    if (editingId !== null) {
      setInventory((previous) =>
        previous.map((oldItem) =>
          oldItem.id === editingId ? item : oldItem
        )
      );
    } else {
      setInventory((previous) => [...previous, item]);
    }

    setForm(emptyForm);
    setEditingId(null);
    setShowForm(false);
  };

  const handleEdit = (item) => {
    setForm({
      productName: item.productName,
      productCode: item.productCode,
      quantity: String(item.quantity),
      reorderLevel: String(item.reorderLevel),
      unitCost: String(item.unitCost),
      warehouse: item.warehouse,
    });

    setEditingId(item.id);
    setShowForm(true);
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this inventory item?")) {
      setInventory((previous) =>
        previous.filter((item) => item.id !== id)
      );
    }
  };

  const filteredInventory = inventory.filter((item) =>
    [
      item.productName,
      item.productCode,
      item.warehouse,
    ]
      .join(" ")
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  const formatMoney = (amount) =>
    new Intl.NumberFormat("en-US", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(amount);

  const totalItems = inventory.length;

  const totalQuantity = inventory.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  const lowStock = inventory.filter(
    (item) => item.quantity <= item.reorderLevel
  ).length;

  const totalValue = inventory.reduce(
    (sum, item) => sum + item.quantity * item.unitCost,
    0
  );

  const getStockStatus = (item) => {
    if (item.quantity === 0) return "Out of Stock";
    if (item.quantity <= item.reorderLevel) return "Low Stock";
    return "In Stock";
  };

  return (
    <div className="inventory-page">
      <div className="inventory-header">
        <div>
          <h1>Inventory Management</h1>
          <p>Monitor and manage your warehouse stock.</p>
        </div>

        <button
          className="add-inventory-btn"
          onClick={() => {
            setForm(emptyForm);
            setEditingId(null);
            setShowForm(!showForm);
          }}
        >
          + Add Inventory
        </button>
      </div>

      <div className="inventory-summary">
        <div className="inventory-summary-card">
          <span>Total Products</span>
          <h2>{totalItems}</h2>
        </div>

        <div className="inventory-summary-card">
          <span>Total Quantity</span>
          <h2>{totalQuantity.toLocaleString("en-US")}</h2>
        </div>

        <div className="inventory-summary-card">
          <span>Low Stock Items</span>
          <h2>{lowStock}</h2>
        </div>

        <div className="inventory-summary-card">
          <span>Total Stock Value</span>
          <h2>${formatMoney(totalValue)}</h2>
        </div>
      </div>

      <div className="inventory-toolbar">
        <input
          type="search"
          placeholder="Search by product, code or warehouse..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {showForm && (
        <form className="inventory-form" onSubmit={handleSubmit}>
          <h2>
            {editingId !== null
              ? "Edit Inventory Item"
              : "Add New Inventory Item"}
          </h2>

          <label>
            Product Name *
            <input
              type="text"
              name="productName"
              placeholder="Enter product name"
              value={form.productName}
              onChange={handleChange}
              required
            />
          </label>

          <label>
            Product Code *
            <input
              type="text"
              name="productCode"
              placeholder="Enter product code"
              value={form.productCode}
              onChange={handleChange}
              required
            />
          </label>

          <label>
            Current Quantity *
            <input
              type="number"
              name="quantity"
              placeholder="Enter current quantity"
              min="0"
              step="any"
              value={form.quantity}
              onChange={handleChange}
              required
            />
          </label>

          <label>
            Reorder Level *
            <input
              type="number"
              name="reorderLevel"
              placeholder="Enter minimum stock level"
              min="0"
              step="any"
              value={form.reorderLevel}
              onChange={handleChange}
              required
            />
          </label>

          <label>
            Cost Per Unit *
            <input
              type="number"
              name="unitCost"
              placeholder="Enter cost per unit"
              min="0"
              step="any"
              value={form.unitCost}
              onChange={handleChange}
              required
            />
          </label>

          <label>
            Warehouse / Location
            <input
              type="text"
              name="warehouse"
              placeholder="Enter warehouse location"
              value={form.warehouse}
              onChange={handleChange}
            />
          </label>

          <div className="inventory-form-actions">
            <button type="submit">
              {editingId !== null ? "Update Inventory" : "Save Inventory"}
            </button>

            <button
              type="button"
              className="cancel-inventory-btn"
              onClick={() => {
                setShowForm(false);
                setForm(emptyForm);
                setEditingId(null);
              }}
            >
              Cancel
            </button>
          </div>
        </form>
      )}

      <div className="inventory-table-container">
        <table className="inventory-table">
          <thead>
            <tr>
              <th>Product Name</th>
              <th>Product Code</th>
              <th>Quantity</th>
              <th>Reorder Level</th>
              <th>Unit Cost</th>
              <th>Total Value</th>
              <th>Warehouse</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {filteredInventory.length > 0 ? (
              filteredInventory.map((item) => (
                <tr key={item.id}>
                  <td>{item.productName}</td>
                  <td>{item.productCode}</td>
                  <td>{item.quantity}</td>
                  <td>{item.reorderLevel}</td>
                  <td>${formatMoney(item.unitCost)}</td>
                  <td>
                    ${formatMoney(item.quantity * item.unitCost)}
                  </td>
                  <td>{item.warehouse || "—"}</td>
                  <td>
                    <span
                      className={`stock-status ${getStockStatus(item)
                        .toLowerCase()
                        .replaceAll(" ", "-")}`}
                    >
                      {getStockStatus(item)}
                    </span>
                  </td>
                  <td>
                    <div className="inventory-actions">
                      <button onClick={() => handleEdit(item)}>
                        Edit
                      </button>
                      <button onClick={() => handleDelete(item.id)}>
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="9" className="empty-inventory">
                  {search
                    ? "No inventory items found matching your search."
                    : "No inventory items found"}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}