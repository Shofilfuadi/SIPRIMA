import React from "react";
import { useNavigate } from "react-router-dom";
import { useAssetContext } from "../../contexts/AssetContext";
import "./konfirmasi-input-risiko.css";

export default function KonfirmasiInputRisiko() {
  const navigate = useNavigate();
  const { assetData, addRisk, resetAssetData } = useAssetContext();

  const handleConfirm = () => {
    // Membuat objek risiko baru berdasarkan data yang ada
    const newRisk = {
      id: Date.now(), // Menggunakan timestamp sebagai ID unik
      idAset: assetData.idAset,
      judulRisiko: assetData.judulRisiko,
      deskripsiRisiko: assetData.deskripsiRisiko,
      penyebab: assetData.penyebab,
      dampak: assetData.dampak,
      probabilitas: assetData.probabilitas,
      nilaiDampak: assetData.nilaiDampak,
      levelRisiko: assetData.levelRisiko,
      kriteria: assetData.kriteria,
      prioritas: assetData.prioritas,
      status: assetData.status,
    };

    // Menambahkan risiko ke array risks
    addRisk(newRisk);

    // Reset data setelah konfirmasi
    resetAssetData();

    // Navigate ke halaman notifikasi
    navigate("/notifikasi-user-dinas");
  };

  return (
    <div className="dashboard-container">
      {/* Navbar */}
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
        Input Risiko
      </div>

      {/* Form Card */}
      <div className="form-card">
        <div
          className="form-header"
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "10px",
          }}
        >
          <img src="/logo.png" alt="icon" className="form-icon" />
          <h1>Input Risiko</h1>
        </div>

        <form className="form-grid">
          <div>
            <label>ID Aset</label>
            <input type="text" value={assetData.idAset} readOnly />
          </div>
          <div>
            <label>Judul Risiko</label>
            <input type="text" value={assetData.judulRisiko} readOnly />
          </div>

          <div>
            <label>Deskripsi Risiko</label>
            <input type="text" value={assetData.deskripsiRisiko} readOnly />
          </div>
          <div>
            <label>Penyebab</label>
            <input type="text" value={assetData.penyebab} readOnly />
          </div>

          <div>
            <label>Dampak</label>
            <input type="text" value={assetData.dampak} readOnly />
          </div>
          <div>
            <label>Probabilitas</label>
            <input type="text" value={assetData.probabilitas} readOnly />
          </div>

          <div>
            <label>Nilai Dampak</label>
            <input type="text" value={assetData.nilaiDampak} readOnly />
          </div>
          <div>
            <label>Level Risiko</label>
            <input type="text" value={assetData.levelRisiko} readOnly />
          </div>

          <div>
            <label>Prioritas</label>
            <input type="text" value={assetData.prioritas} readOnly />
          </div>
          <div>
            <label>Status</label>
            <input type="text" value={assetData.status} readOnly />
          </div>
        </form>

        {/* Buttons */}
        <div className="form-actions">
          <button
            type="button"
            className="btn-cancel"
            onClick={() => navigate("/InputRisiko2")}
          >
            Batal
          </button>
          <button type="submit" className="btn-confirm" onClick={handleConfirm}>
            Konfirmasi
          </button>
        </div>
      </div>
    </div>
  );
}
