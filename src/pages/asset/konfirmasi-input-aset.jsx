import React from "react";
import { useNavigate } from "react-router-dom";
import { useAssetContext } from "../../contexts/AssetContext";
import "./konfirmasi-input-aset.css";

export default function KonfirmasiInputAset() {
  const navigate = useNavigate();
  const { assetData, addAsset, resetAssetData } = useAssetContext();

  const handleConfirm = () => {
    // Membuat objek asset baru berdasarkan data yang ada
    const newAsset = {
      id: Date.now(), // Menggunakan timestamp sebagai ID unik
      kategori: assetData.kategori,
      subKategori: assetData.subKategori,
      namaAset: assetData.namaAset,
      deskripsiAset: assetData.deskripsiAset,
      detailPerolehan: {
        tanggalPerolehan: assetData.tanggalPerolehan,
        nilaiPerolehan: parseInt(assetData.nilaiPerolehan),
        metodePerolehan: "Pembelian", // Default, bisa disesuaikan
        vendor: "Unknown", // Default, bisa disesuaikan
      },
      penanggungJawab: {
        nama: assetData.penanggungJawab,
        jabatan: "Unknown", // Default, bisa disesuaikan
        departemen: "Unknown", // Default, bisa disesuaikan
      },
      status: assetData.status,
      risiko: "Rendah", // Default, bisa disesuaikan
      kondisiAset: assetData.kondisiAset,
      lokasi: assetData.lokasi,
      idAsset: assetData.idAsset,
    };

    // Menambahkan asset ke dummyData
    addAsset(newAsset);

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
        Input Asset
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
          <h1>Input Asset</h1>
        </div>

        <form className="form-grid">
          <div>
            <label>Kategori Asset</label>
            <input type="text" value={assetData.kategori} readOnly />
          </div>

          <div>
            <label>Nama Asset</label>
            <input type="text" value={assetData.namaAset} readOnly />
          </div>
          <div>
            <label>Sub Kategori</label>
            <input type="text" value={assetData.subKategori} readOnly />
          </div>

          <div>
            <label>Kondisi Asset</label>
            <input type="text" value={assetData.kondisiAset} readOnly />
          </div>
          <div>
            <label>Tanggal Perolehan Asset</label>
            <input type="date" value={assetData.tanggalPerolehan} readOnly />
          </div>

          <div>
            <label>Lokasi</label>
            <input type="text" value={assetData.lokasi} readOnly />
          </div>

          <div>
            <label>Nilai Perolehan Asset</label>
            <input type="number" value={assetData.nilaiPerolehan} readOnly />
          </div>

          {assetData.doc && (
            <div>
              <label>Lampiran Bukti</label>
              <input
                type="text"
                value={assetData.doc.name || "File terlampir"}
                readOnly
              />
            </div>
          )}

          <div className="col-span">
            <label>Deskripsi Asset</label>
            <input type="text" value={assetData.deskripsiAset} readOnly />
          </div>

          <div className="col-span">
            <label>Status</label>
            <input type="text" value={assetData.status} readOnly />
          </div>

          <div className="col-span">
            <label>Penanggung Jawab</label>
            <input type="text" value={assetData.penanggungJawab} readOnly />
          </div>
        </form>

        {/* Buttons */}
        <div className="form-actions">
          <button
            type="button"
            className="btn-cancel"
            onClick={() => navigate("/AsetInput3")}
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
