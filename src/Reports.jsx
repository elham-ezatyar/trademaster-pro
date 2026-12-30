import { useState } from "react";

function Reports() {
  const [reportType, setReportType] = useState("Overview");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");

  const reportTypes = [
    "Overview",
    "Sales Report",
    "Purchase Report",
    "Expense Report",
    "Profit & Loss",
    "Inventory Report",
  ];

  const reportDescriptions = {
    Overview: "View a summary of your business performance.",
    "Sales Report": "Review sales transactions and revenue.",
    "Purchase Report": "Review purchases and supplier transactions.",
    "Expense Report": "Analyze your business expenses.",
    "Profit & Loss": "Review business income, expenses and profit.",
    "Inventory Report": "Review stock quantities and inventory value.",
  };

  const handleReset = () => {
    setStartDate("");
    setEndDate("");
    setReportType("Overview");
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="reports-page">
      <div className="reports-header">
        <div>
          <h2>Business Reports</h2>
          <p>Analyze and review your business performance.</p>
        </div>

        <button className="print-report-btn" onClick={handlePrint}>
          Print Report
        </button>
      </div>

      <section className="report-filters">
        <div className="report-filter-field">
          <label>Report Type</label>
          <select
            value={reportType}
            onChange={(e) => setReportType(e.target.value)}
          >
            {reportTypes.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </div>

        <div className="report-filter-field">
          <label>Start Date</label>
          <input
            type="date"
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
          />
        </div>

        <div className="report-filter-field">
          <label>End Date</label>
          <input
            type="date"
            value={endDate}
            min={startDate || undefined}
            onChange={(e) => setEndDate(e.target.value)}
          />
        </div>

        <button className="reset-report-btn" onClick={handleReset}>
          Reset Filters
        </button>
      </section>

      <section className="report-title-card">
        <div>
          <span className="report-tag">TRADEMASTER PRO REPORT</span>
          <h2>{reportType}</h2>
          <p>{reportDescriptions[reportType]}</p>
        </div>

        <div className="report-decoration">R</div>
      </section>

      <section className="report-metrics">
        <div className="report-metric-card">
          <span>Total Revenue</span>
          <h3>$0.00</h3>
          <small>Based on recorded sales</small>
        </div>

        <div className="report-metric-card">
          <span>Total Purchases</span>
          <h3>$0.00</h3>
          <small>Based on recorded purchases</small>
        </div>

        <div className="report-metric-card">
          <span>Total Expenses</span>
          <h3>$0.00</h3>
          <small>Based on recorded expenses</small>
        </div>

        <div className="report-metric-card">
          <span>Net Profit</span>
          <h3>$0.00</h3>
          <small>Revenue minus costs</small>
        </div>
      </section>

      <section className="report-content">
        <div className="report-panel">
          <div className="report-panel-heading">
            <div>
              <h3>Report Details</h3>
              <p>{reportType} information</p>
            </div>
          </div>

          <div className="report-empty">
            <div className="report-empty-icon">▤</div>
            <h3>No Report Data Available</h3>
            <p>
              Your business report will appear here after transactions
              are recorded and connected to the reporting system.
            </p>
          </div>
        </div>
      </section>

      <div className="report-footer">
        <span>TradeMaster Pro</span>
        <span>Professional Business Reporting</span>
      </div>
    </div>
  );
}

export default Reports;