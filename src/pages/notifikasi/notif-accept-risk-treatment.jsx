import React from "react";
import { useNavigate } from "react-router-dom";
import "./notif-accept-risk-treatment.css";

export default function Dashboard() {
  const navigate = useNavigate();

  return (
    <div className="page-wrapper">
      <nav className="navbar">
        <div className="navbar-left">
          <img src="/logo.png" alt="Logo" className="logo" />
          <span className="brand">SIPRIMA</span>
        </div>
        <div className="navbar-center">
          <a href="/Dashboard" className="active">
            Dashboard
          </a>
          <a href="/Dashboard">Requests</a>
        </div>
        <div className="navbar-right">
          <div
            className="icon"
            onClick={() => navigate("/notifikasi-user-dinas")}
          >
            🔔
          </div>
          <div className="profile">👤</div>
        </div>
      </nav>

      {/* Breadcrumb */}
      <div className="breadcrumb">
        <span onClick={() => navigate("/Dashboard")}>Dashboard</span> {">"}{" "}
        Notification
      </div>

      {/* Main content */}
      <div className="main-content">
        {/* Sidebar */}
        <aside className="sidebar">
          <div className="sidebar-scroll">
            <button className="sidebar-btn">Aset Laptop</button>
            <button className="sidebar-btn">Aset Komputer</button>
            <button className="sidebar-btn">Data Cloud</button>
            <button className="sidebar-btn">Server</button>
            <button className="sidebar-btn">Microsoft Office</button>
            <button className="sidebar-btn">Router</button>
            <button className="sidebar-btn">Printer</button>
            <button className="sidebar-btn">Firewall</button>
          </div>
        </aside>

        {/* Asset detail panel */}
        <section className="asset-detail">
          <div className="asset-card">
            <div className="asset-header">
              <h3>Aset Laptop</h3>
              <span className="asset-date">10/10/2025 - 17:23:34 PM</span>
            </div>
            <div className="asset-body">
              <p>
                <b>Asset-Risiko</b> :{" "}
              </p>
              <p>
                <b>Strategi</b> :{" "}
              </p>
              <p>
                <b>Pengendalian</b> :{" "}
              </p>
              <p>
                <b>Person in Change</b> :{" "}
              </p>
              <p>
                <b>Biaya</b> :{" "}
              </p>
              <p>
                <b>PxD</b> :{" "}
              </p>
              <p className="asset-id">
                <b>ID RISK :</b>
              </p>
            </div>
          </div>

          <button
            className="risk-btn"
            onClick={() => navigate("/Maintenance1")}
          >
            Maintenance
          </button>
        </section>
      </div>
    </div>
  );
}
