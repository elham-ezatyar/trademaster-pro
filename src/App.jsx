import { useState } from "react";
import Product from "./Product";
import Suppliers from "./Suppliers";
import Customers from "./Customers";
import Purchases from "./Purchases";
import Sales from "./Sales";
import Inventory from "./Inventory";
import Expenses from "./Expenses";
import Reports from "./Reports";
import Settings from "./Settings";
import "./App.css";

const menu = [
  ["▦", "Dashboard"],
  ["📦", "Products"],
  ["♙", "Suppliers"],
  ["♧", "Customers"],
  ["↙️", "Purchases"],
  ["↗️", "Sales"],
  ["▤", "Inventory"],
  ["$", "Expenses"],
  ["▥", "Reports"],
  ["⚙", "Settings"],
];

function App() {
  const [active, setActive] = useState("Dashboard");

  const stats = [
    { title: "Total Revenue", value: "$48,250", change: "+12.8%", icon: "↗️" },
    { title: "Total Purchases", value: "$21,400", change: "+8.4%", icon: "↙️" },
    { title: "Total Products", value: "1,284", change: "+5.2%", icon: "▦" },
    { title: "Net Profit", value: "$12,680", change: "+16.5%", icon: "$" },
  ];

  return (
    <div className="app">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-icon">T</div>
          <div>
            <h2>TradeMaster</h2>
            <span>PRO MANAGEMENT</span>
          </div>
        </div>

        <p className="menu-label">MAIN MENU</p>

        <nav>
          {menu.map(([icon, name]) => (
            <button
              key={name}
              className={active === name ? "nav-item active" : "nav-item"}
              onClick={() => setActive(name)}
            >
              <span>{icon}</span>
              {name}
              {name === "Dashboard" && <i />}
            </button>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <div className="user-avatar">TM</div>
          <div>
            <strong>Elhamullah Ezatyar</strong>
            <small>System Administrator</small>
          </div>
        </div>
      </aside>

      <main className="main">
        <header className="topbar">
          <div>
            <p>WORKSPACE / OVERVIEW</p>
            <h1>{active}</h1>
          </div>

          <div className="top-actions">
            <span className="status">● System Online</span>
            <button className="notification">♧</button>
            <div className="profile">TM</div>
          </div>
        </header>

        {active === "Products" ? (
          <Product />
        ) : active === "Suppliers" ? (
          <Suppliers />
        ) : active === "Customers" ? (
          <Customers />
        ) : active === "Purchases" ? (
          <Purchases />
        ) : active === "Sales" ? (
          <Sales />
        ) : active === "Inventory" ? (
          <Inventory />
        ) : active === "Expenses" ? (
          <Expenses />
        ) : active === "Reports" ? (
          <Reports />
        ) : active === "Settings" ? (
          <Settings />
        ) : active === "Dashboard" ? (
          <>
            <section className="welcome">
              <div>
                <span className="welcome-tag">BUSINESS OVERVIEW</span>
                <h2>Welcome to TradeMaster Pro</h2>
                <p>
                  Manage your trading business with intelligence and precision.
                </p>
              </div>
              <div className="welcome-decoration">T</div>
            </section>

            <section className="section-heading">
              <div>
                <h2>Business Overview</h2>
                <p>Your business performance at a glance</p>
              </div>
              <button className="date-button">◷ Last 30 Days⌄</button>
            </section>

            <section className="stats-grid">
              {stats.map((item) => (
                <div className="stat-card" key={item.title}>
                  <div className="stat-top">
                    <span>{item.title}</span>
                    <div className="stat-icon">{item.icon}</div>
                  </div>
                  <h2>{item.value}</h2>
                  <p>
                    <strong>{item.change}</strong>
                    <span> vs last month</span>
                  </p>
                </div>
              ))}
            </section>

            <section className="content-grid">
              <div className="panel performance">
                <div className="panel-heading">
                  <div>
                    <h3>Financial Performance</h3>
                    <p>Revenue overview</p>
                  </div>
                  <span className="panel-menu">•••</span>
                </div>

                <div className="chart-placeholder">
                  <div className="chart-value">$48,250</div>
                  <div className="chart-bars">
                    {[35, 55, 42, 72, 48, 85, 62, 95, 68, 80, 58, 100].map(
                      (h, i) => (
                        <div className="bar-wrap" key={i}>
                          <div className="bar" style={{ height: `${h}%` }} />
                        </div>
                      )
                    )}
                  </div>
                  <div className="chart-months">
                    <span>Jan</span>
                    <span>Mar</span>
                    <span>May</span>
                    <span>Jul</span>
                    <span>Sep</span>
                    <span>Dec</span>
                  </div>
                </div>
              </div>

              <div className="panel summary">
                <div className="panel-heading">
                  <div>
                    <h3>Quick Summary</h3>
                    <p>Business statistics</p>
                  </div>
                </div>

                <div className="summary-row">
                  <span>Active Products</span>
                  <strong>1,284</strong>
                </div>
                <div className="summary-row">
                  <span>Total Suppliers</span>
                  <strong>86</strong>
                </div>
                <div className="summary-row">
                  <span>Total Customers</span>
                  <strong>342</strong>
                </div>
                <div className="summary-row">
                  <span>Pending Orders</span>
                  <strong>18</strong>
                </div>
              </div>
            </section>
          </>
        ) : (
          <section className="welcome">
            <div>
              <span className="welcome-tag">TRADEMASTER PRO</span>
              <h2>{active}</h2>
              <p>This section is being prepared.</p>
            </div>
            <div className="welcome-decoration">T</div>
          </section>
        )}

        <div className="footer">
          TradeMaster Pro · Professional Trading Management System
        </div>
      </main>
    </div>
  );
}

export default App;