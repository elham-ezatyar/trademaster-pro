import { useState } from "react";

export default function Customers() {
  const emptyForm = {
    customerName: "",
    customerType: "Individual",
    companyName: "",
    contactPerson: "",
    phone: "",
    email: "",
    address: "",
    notes: "",
  };

  const [customers, setCustomers] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [showForm, setShowForm] = useState(false);
  const [search, setSearch] = useState("");
  const [editingId, setEditingId] = useState(null);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (editingId !== null) {
      setCustomers(
        customers.map((customer) =>
          customer.id === editingId
            ? { ...form, id: editingId }
            : customer
        )
      );
    } else {
      setCustomers([
        ...customers,
        { ...form, id: Date.now() },
      ]);
    }

    setForm(emptyForm);
    setEditingId(null);
    setShowForm(false);
  };

  const handleEdit = (customer) => {
    setForm({
      customerName: customer.customerName,
      customerType: customer.customerType,
      companyName: customer.companyName,
      contactPerson: customer.contactPerson,
      phone: customer.phone,
      email: customer.email,
      address: customer.address,
      notes: customer.notes,
    });

    setEditingId(customer.id);
    setShowForm(true);
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this customer?")) {
      setCustomers(
        customers.filter((customer) => customer.id !== id)
      );
    }
  };

  const filteredCustomers = customers.filter((customer) =>
    [
      customer.customerName,
      customer.companyName,
      customer.contactPerson,
      customer.phone,
      customer.email,
    ]
      .join(" ")
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <div className="customers-page">
      <div className="customers-header">
        <div>
          <h1>Customers Management</h1>
          <p>Manage and organize your business customers.</p>
        </div>

        <button
          className="add-customer-btn"
          onClick={() => {
            setForm(emptyForm);
            setEditingId(null);
            setShowForm(!showForm);
          }}
        >
          + Add Customer
        </button>
      </div>

      <div className="customers-toolbar">
        <input
          type="text"
          placeholder="Search customers..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <span>Total Customers: {customers.length}</span>
      </div>

      {showForm && (
        <form className="customer-form" onSubmit={handleSubmit}>
          <h2>
            {editingId !== null ? "Edit Customer" : "Add New Customer"}
          </h2>

          <input
            name="customerName"
            placeholder="Customer Name *"
            value={form.customerName}
            onChange={handleChange}
            required
          />

          <select
            name="customerType"
            value={form.customerType}
            onChange={handleChange}
          >
            <option value="Individual">Individual</option>
            <option value="Business">Business</option>
          </select>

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

          <div className="customer-form-actions">
            <button type="submit">
              {editingId !== null ? "Update Customer" : "Save Customer"}
            </button>

            <button
              type="button"
              className="cancel-customer-btn"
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

      <div className="customers-table-container">
        <table className="customers-table">
          <thead>
            <tr>
              <th>Customer Name</th>
              <th>Type</th>
              <th>Company</th>
              <th>Phone</th>
              <th>Email</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {filteredCustomers.length > 0 ? (
              filteredCustomers.map((customer) => (
                <tr key={customer.id}>
                  <td>{customer.customerName}</td>
                  <td>{customer.customerType}</td>
                  <td>{customer.companyName || "—"}</td>
                  <td>{customer.phone || "—"}</td>
                  <td>{customer.email || "—"}</td>
                  <td>
                    <div className="customer-actions">
                      <button onClick={() => handleEdit(customer)}>
                        Edit
                      </button>

                      <button onClick={() => handleDelete(customer.id)}>
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="6" className="empty-customers">
                  {search
                    ? "No customers found matching your search."
                    : "No customers found"}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}