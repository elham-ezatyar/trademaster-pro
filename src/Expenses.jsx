import { useState } from "react";

function Expenses() {
  const [expenses, setExpenses] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [search, setSearch] = useState("");
  const [editingId, setEditingId] = useState(null);

  const [form, setForm] = useState({
    expenseDate: "",
    category: "",
    description: "",
    amount: "",
    paymentMethod: "",
    notes: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const resetForm = () => {
    setForm({
      expenseDate: "",
      category: "",
      description: "",
      amount: "",
      paymentMethod: "",
      notes: "",
    });
    setEditingId(null);
    setShowForm(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const newExpense = {
      ...form,
      amount: Number(form.amount),
      id: editingId || Date.now(),
    };

    if (editingId) {
      setExpenses((prev) =>
        prev.map((expense) =>
          expense.id === editingId ? newExpense : expense
        )
      );
    } else {
      setExpenses((prev) => [...prev, newExpense]);
    }

    resetForm();
  };

  const handleEdit = (expense) => {
    setForm({
      expenseDate: expense.expenseDate,
      category: expense.category,
      description: expense.description,
      amount: String(expense.amount),
      paymentMethod: expense.paymentMethod,
      notes: expense.notes,
    });

    setEditingId(expense.id);
    setShowForm(true);
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this expense?")) {
      setExpenses((prev) => prev.filter((expense) => expense.id !== id));
    }
  };

  const filteredExpenses = expenses.filter((expense) =>
    [
      expense.category,
      expense.description,
      expense.paymentMethod,
      expense.expenseDate,
    ]
      .join(" ")
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  const totalExpenses = expenses.reduce(
    (total, expense) => total + expense.amount,
    0
  );

  const formatCurrency = (amount) =>
    new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(amount);

  return (
    <div className="expenses-page">
      <div className="expenses-header">
        <div>
          <h2>Expenses Management</h2>
          <p>Track and manage all your business expenses.</p>
        </div>

        <button
          className="add-expense-btn"
          onClick={() => {
            resetForm();
            setShowForm(true);
          }}
        >
          + Add Expense
        </button>
      </div>

      <div className="expense-summary">
        <div className="expense-summary-card">
          <h3>Total Expenses</h3>
          <p>{formatCurrency(totalExpenses)}</p>
        </div>

        <div className="expense-summary-card">
          <h3>Total Records</h3>
          <p>{expenses.length}</p>
        </div>

        <div className="expense-summary-card">
          <h3>This Month</h3>
          <p>
            {formatCurrency(
              expenses
                .filter((expense) => {
                  const date = new Date(expense.expenseDate);
                  const now = new Date();

                  return (
                    date.getMonth() === now.getMonth() &&
                    date.getFullYear() === now.getFullYear()
                  );
                })
                .reduce((total, expense) => total + expense.amount, 0)
            )}
          </p>
        </div>
      </div>

      {showForm && (
        <form className="expense-form" onSubmit={handleSubmit}>
          <h3>{editingId ? "Edit Expense" : "Add New Expense"}</h3>

          <input
            type="date"
            name="expenseDate"
            value={form.expenseDate}
            onChange={handleChange}
            required
          />

          <input
            type="text"
            name="category"
            placeholder="Expense Category"
            value={form.category}
            onChange={handleChange}
            required
          />

          <input
            type="text"
            name="description"
            placeholder="Expense Description"
            value={form.description}
            onChange={handleChange}
            required
          />

          <input
            type="number"
            name="amount"
            placeholder="Amount ($)"
            value={form.amount}
            onChange={handleChange}
            min="0.01"
            step="0.01"
            required
          />

          <select
            name="paymentMethod"
            value={form.paymentMethod}
            onChange={handleChange}
            required
          >
            <option value="">Select Payment Method</option>
            <option value="Cash">Cash</option>
            <option value="Bank Transfer">Bank Transfer</option>
            <option value="Card">Card</option>
            <option value="Other">Other</option>
          </select>

          <textarea
            name="notes"
            placeholder="Additional Notes (Optional)"
            value={form.notes}
            onChange={handleChange}
            rows="3"
          />

          <div className="expense-form-actions">
            <button type="submit">
              {editingId ? "Update Expense" : "Save Expense"}
            </button>

            <button
              type="button"
              className="cancel-expense-btn"
              onClick={resetForm}
            >
              Cancel
            </button>
          </div>
        </form>
      )}

      <div className="expenses-toolbar">
        <input
          type="text"
          placeholder="Search expenses..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="expenses-table-container">
        <table className="expenses-table">
          <thead>
            <tr>
              <th>Date</th>
              <th>Category</th>
              <th>Description</th>
              <th>Payment Method</th>
              <th>Amount</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {filteredExpenses.length > 0 ? (
              filteredExpenses.map((expense) => (
                <tr key={expense.id}>
                  <td>{expense.expenseDate}</td>
                  <td>{expense.category}</td>
                  <td>{expense.description}</td>
                  <td>{expense.paymentMethod}</td>
                  <td>{formatCurrency(expense.amount)}</td>
                  <td>
                    <div className="expense-actions">
                      <button onClick={() => handleEdit(expense)}>
                        Edit
                      </button>

                      <button onClick={() => handleDelete(expense.id)}>
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="6">
                  <div className="empty-expenses">
                    <h3>No Expenses Found</h3>
                    <p>Your expense records will appear here.</p>
                  </div>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Expenses;