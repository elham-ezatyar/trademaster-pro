import { useState } from "react";

export default function Suppliers() {
  const [suppliers, setSuppliers] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [search, setSearch] = useState("");
  const [editingId, setEditingId] = useState(null);

  const emptyForm = {
    supplierName: "",
    companyName: "",
    contactPerson: "",
    phone: "",
    email: "",
    address: "",
    notes: "",
  };

  const [form, setForm] = useState(emptyForm);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (editingId !== null) {
      setSuppliers(
        suppliers.map((supplier) =>
          supplier.id === editingId
            ? { ...form, id: editingId }
            : supplier
        )
      );
    } else {
      setSuppliers([
        ...suppliers,
        { ...form, id: Date.now() },
      ]);
    }

    setForm(emptyForm);
    setEditingId(null);
    setShowForm(false);
  };

  const handleEdit = (supplier) => {
    setForm({
      supplierName: supplier.supplierName,
      companyName: supplier.companyName,
      contactPerson: supplier.contactPerson,
      phone: supplier.phone,
      email: supplier.email,
      address: supplier.address,
      notes: supplier.notes,
    });
    setEditingId(supplier.id);
    setShowForm(true);
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this supplier?")) {
      setSuppliers(suppliers.filter((supplier) => supplier.id !== id));
    }
  };

  const filteredSuppliers = suppliers.filter((supplier) =>
    [
      supplier.supplierName,
      supplier.companyName,
      supplier.phone,
      supplier.email,
    ]
      .join(" ")
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <div className="suppliers-page">
      <div className="suppliers-header">
        <div>
          <h1>Suppliers Management</h1>
          <p>Manage and organize your business suppliers.</p>
        </div>

        <button
          className="add-supplier-btn"
          onClick={() => {
            setForm(emptyForm);
            setEditingId(null);
            setShowForm(!showForm);
          }}
        >
          + Add Supplier
        </button>
      </div>

      <div className="suppliers-toolbar">
        <input
          type="text"
          placeholder="Search suppliers..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <span>Total Suppliers: {suppliers.length}</span>
      </div>

      {showForm && (
        <form className="supplier-form" onSubmit={handleSubmit}>
          <h2>{editingId !== null ? "Edit Supplier" : "Add New Supplier"}</h2>

          <input
            name="supplierName"
            placeholder="Supplier Name *"
            value={form.supplierName}
            onChange={handleChange}
            required
          />

          <input
            name="companyName"
            placeholder="Company Name"
            value={form.companyName}
            onChange={handleChange}
          />

          <input
            name="contactPerson"
            placeholder="Contact Person"
            value={form.contactPerson}
            onChange={handleChange}
          />

          <input
            name="phone"
            type="tel"
            placeholder="Phone Number"
            value={form.phone}
            onChange={handleChange}
          />

          <input
            name="email"
            type="email"
            placeholder="Email Address"
            value={form.email}
            onChange={handleChange}
          />

          <input
            name="address"
            placeholder="Address"
            value={form.address}
            onChange={handleChange}
          />

          <textarea
            name="notes"
            placeholder="Additional Notes"
            value={form.notes}
            onChange={handleChange}
          />

          <div className="supplier-form-actions">
            <button type="submit">
              {editingId !== null ? "Update Supplier" : "Save Supplier"}
            </button>

            <button
              type="button"
              className="cancel-supplier-btn"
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

      <div className="suppliers-table-container">
        <table className="suppliers-table">
          <thead>
            <tr>
              <th>Supplier Name</th>
              <th>Company</th>
              <th>Contact Person</th>
              <th>Phone</th>
              <th>Email</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {filteredSuppliers.length > 0 ? (
              filteredSuppliers.map((supplier) => (
                <tr key={supplier.id}>
                  <td>{supplier.supplierName}</td>
                  <td>{supplier.companyName || "—"}</td>
                  <td>{supplier.contactPerson || "—"}</td>
                  <td>{supplier.phone || "—"}</td>
                  <td>{supplier.email || "—"}</td>
                  <td>
                    <div className="supplier-actions">
                      <button onClick={() => handleEdit(supplier)}>
                        Edit
                      </button>
                      <button onClick={() => handleDelete(supplier.id)}>
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="6" className="empty-suppliers">
                  {search
                    ? "No suppliers found matching your search."
                    : "No suppliers found"}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}