import React from "react";
import { useNavigate } from "react-router-dom";
import "./notif-reject-risk.css";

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
            <button className="sidebar-btn">Extra Button 1</button>
            <button className="sidebar-btn">Extra Button 2</button>
            <button className="sidebar-btn">Extra Button 3</button>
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
                <b>Id Asset:</b>
              </p>
              <p>
                <b>Kategori Risiko:</b>
              </p>
              <p>
                <b>Level Risiko:</b>
              </p>
              <p>
                <b>Person in Change:</b>
              </p>
              <p>
                <b>Type Risiko:</b>
              </p>
              <p>
                <b>Tindakan:</b>
              </p>
              <p>
                <b className="status-rejected">Status Pengajuan : DITOLAK</b>
              </p>
              <p>
                <b>Alasan:</b>
              </p>
            </div>
          </div>

          <button
            className="aset-btn"
            onClick={() => navigate("/InputRisiko1")}
          >
            Input Risk
          </button>
        </section>
      </div>
    </div>
  );
}
