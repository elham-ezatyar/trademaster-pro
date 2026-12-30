import { useState } from "react";

export default function Sales() {
  const emptyForm = {
    saleDate: "",
    customerName: "",
    productName: "",
    quantity: "",
    pricePerUnit: "",
    notes: "",
  };

  const [sales, setSales] = useState([]);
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

    const sale = {
      ...form,
      id: editingId ?? Date.now(),
      quantity: Number(form.quantity),
      pricePerUnit: Number(form.pricePerUnit),
      totalAmount,
    };

    if (editingId !== null) {
      setSales(sales.map((item) =>
        item.id === editingId ? sale : item
      ));
    } else {
      setSales([...sales, sale]);
    }

    setForm(emptyForm);
    setEditingId(null);
    setShowForm(false);
  };

  const handleEdit = (sale) => {
    setForm({
      saleDate: sale.saleDate,
      customerName: sale.customerName,
      productName: sale.productName,
      quantity: String(sale.quantity),
      pricePerUnit: String(sale.pricePerUnit),
      notes: sale.notes,
    });

    setEditingId(sale.id);
    setShowForm(true);
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this sale?")) {
      setSales(sales.filter((item) => item.id !== id));
    }
  };

  const filteredSales = sales.filter((item) =>
    [item.customerName, item.productName, item.saleDate]
      .join(" ")
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  const formatMoney = (amount) =>
    new Intl.NumberFormat("en-US", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(amount);

  const totalSales = sales.reduce(
    (sum, item) => sum + item.totalAmount,
    0
  );

  return (
    <div className="sales-page">
      <div className="sales-header">
        <div>
          <h1>Sales Management</h1>
          <p>Record and manage all business sales.</p>
        </div>

        <button
          className="add-sale-btn"
          onClick={() => {
            setForm(emptyForm);
            setEditingId(null);
            setShowForm(!showForm);
          }}
        >
          + Add Sale
        </button>
      </div>

      <div className="sale-summary">
        <div className="sale-summary-card">
          <span>Total Sales</span>
          <h2>{sales.length}</h2>
        </div>

        <div className="sale-summary-card">
          <span>Total Sales Amount</span>
          <h2>${formatMoney(totalSales)}</h2>
        </div>
      </div>

      <div className="sales-toolbar">
        <input
          type="search"
          placeholder="Search by customer, product or date..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {showForm && (
        <form className="sale-form" onSubmit={handleSubmit}>
          <h2>
            {editingId !== null ? "Edit Sale" : "Add New Sale"}
          </h2>

          <label>
            Sale Date *
            <input
              type="date"
              name="saleDate"
              value={form.saleDate}
              onChange={handleChange}
              required
            />
          </label>

          <label>
            Customer Name *
            <input
              type="text"
              name="customerName"
              placeholder="Enter customer name"
              value={form.customerName}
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
            Selling Price Per Unit *
            <input
              type="number"
              name="pricePerUnit"
              placeholder="Enter selling price"
              min="0"
              step="any"
              value={form.pricePerUnit}
              onChange={handleChange}
              required
            />
          </label>

          <div className="sale-total-preview">
            <span>Total Sale Amount</span>
            <strong>${formatMoney(totalAmount)}</strong>
          </div>

          <label className="sale-notes">
            Notes
            <textarea
              name="notes"
              placeholder="Additional information..."
              value={form.notes}
              onChange={handleChange}
            />
          </label>

          <div className="sale-form-actions">
            <button type="submit">
              {editingId !== null ? "Update Sale" : "Save Sale"}
            </button>

            <button
              type="button"
              className="cancel-sale-btn"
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

      <div className="sales-table-container">
        <table className="sales-table">
          <thead>
            <tr>
              <th>Date</th>
              <th>Customer</th>
              <th>Product</th>
              <th>Quantity</th>
              <th>Price Per Unit</th>
              <th>Total Amount</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {filteredSales.length > 0 ? (
              filteredSales.map((item) => (
                <tr key={item.id}>
                  <td>{item.saleDate}</td>
                  <td>{item.customerName}</td>
                  <td>{item.productName}</td>
                  <td>{item.quantity}</td>
                  <td>${formatMoney(item.pricePerUnit)}</td>
                  <td>${formatMoney(item.totalAmount)}</td>
                  <td>
                    <div className="sale-actions">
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
                <td colSpan="7" className="empty-sales">
                  {search
                    ? "No sales found matching your search."
                    : "No sales found"}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}