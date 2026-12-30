import { useState } from "react";

export default function Purchases() {
  const emptyForm = {
    purchaseDate: "",
    supplierName: "",
    productName: "",
    quantity: "",
    pricePerUnit: "",
    notes: "",
  };

  const [purchases, setPurchases] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [showForm, setShowForm] = useState(false);
  const [search, setSearch] = useState("");
  const [editingId, setEditingId] = useState(null);

  const totalAmount =
    Number(form.quantity || 0) * Number(form.pricePerUnit || 0);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const purchase = {
      ...form,
      id: editingId ?? Date.now(),
      quantity: Number(form.quantity),
      pricePerUnit: Number(form.pricePerUnit),
      totalAmount,
    };

    if (editingId !== null) {
      setPurchases(
        purchases.map((item) =>
          item.id === editingId ? purchase : item
        )
      );
    } else {
      setPurchases([...purchases, purchase]);
    }

    setForm(emptyForm);
    setEditingId(null);
    setShowForm(false);
  };

  const handleEdit = (purchase) => {
    setForm({
      purchaseDate: purchase.purchaseDate,
      supplierName: purchase.supplierName,
      productName: purchase.productName,
      quantity: String(purchase.quantity),
      pricePerUnit: String(purchase.pricePerUnit),
      notes: purchase.notes,
    });

    setEditingId(purchase.id);
    setShowForm(true);
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this purchase?")) {
      setPurchases(purchases.filter((item) => item.id !== id));
    }
  };

  const filteredPurchases = purchases.filter((item) =>
    [
      item.supplierName,
      item.productName,
      item.purchaseDate,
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

  const totalPurchases = purchases.reduce(
    (sum, item) => sum + item.totalAmount,
    0
  );

  return (
    <div className="purchases-page">
      <div className="purchases-header">
        <div>
          <h1>Purchases Management</h1>
          <p>Record and manage all business purchases.</p>
        </div>

        <button
          className="add-purchase-btn"
          onClick={() => {
            setForm(emptyForm);
            setEditingId(null);
            setShowForm(!showForm);
          }}
        >
          + Add Purchase
        </button>
      </div>

      <div className="purchase-summary">
        <div className="purchase-summary-card">
          <span>Total Purchases</span>
          <h2>{purchases.length}</h2>
        </div>

        <div className="purchase-summary-card">
          <span>Total Purchase Amount</span>
          <h2>${formatMoney(totalPurchases)}</h2>
        </div>
      </div>

      <div className="purchases-toolbar">
        <input
          type="search"
          placeholder="Search by supplier, product or date..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {showForm && (
        <form className="purchase-form" onSubmit={handleSubmit}>
          <h2>
            {editingId !== null ? "Edit Purchase" : "Add New Purchase"}
          </h2>

          <label>
            Purchase Date *
            <input
              type="date"
              name="purchaseDate"
              value={form.purchaseDate}
              onChange={handleChange}
              required
            />
          </label>

          <label>
            Supplier Name *
            <input
              type="text"
              name="supplierName"
              placeholder="Enter supplier name"
              value={form.supplierName}
              onChange={handleChange}
              required
            />
          </label>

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
            Quantity *
            <input
              type="number"
              name="quantity"
              placeholder="Enter quantity"
              min="0.01"
              step="any"
              value={form.quantity}
              onChange={handleChange}
              required
            />
          </label>

          <label>
            Price Per Unit *
            <input
              type="number"
              name="pricePerUnit"
              placeholder="Enter price per unit"
              min="0"
              step="any"
              value={form.pricePerUnit}
              onChange={handleChange}
              required
            />
          </label>

          <div className="purchase-total-preview">
            <span>Total Purchase Amount</span>
            <strong>${formatMoney(totalAmount)}</strong>
          </div>

          <label className="purchase-notes">
            Notes
            <textarea
              name="notes"
              placeholder="Additional information..."
              value={form.notes}
              onChange={handleChange}
            />
          </label>

          <div className="purchase-form-actions">
            <button type="submit">
              {editingId !== null ? "Update Purchase" : "Save Purchase"}
            </button>

            <button
              type="button"
              className="cancel-purchase-btn"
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

      <div className="purchases-table-container">
        <table className="purchases-table">
          <thead>
            <tr>
              <th>Date</th>
              <th>Supplier</th>
              <th>Product</th>
              <th>Quantity</th>
              <th>Price Per Unit</th>
              <th>Total Amount</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {filteredPurchases.length > 0 ? (
              filteredPurchases.map((item) => (
                <tr key={item.id}>
                  <td>{item.purchaseDate}</td>
                  <td>{item.supplierName}</td>
                  <td>{item.productName}</td>
                  <td>{item.quantity}</td>
                  <td>${formatMoney(item.pricePerUnit)}</td>
                  <td>${formatMoney(item.totalAmount)}</td>
                  <td>
                    <div className="purchase-actions">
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
                <td colSpan="7" className="empty-purchases">
                  {search
                    ? "No purchases found matching your search."
                    : "No purchases found"}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}