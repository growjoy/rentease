export default function KosanModal({ kosan, onClose }) {
  if (!kosan) return null;

  return (
    <div style={overlay}>
      <div style={modal}>
        <h2>{kosan.nama}</h2>

        <img
          src={`http://localhost:5000/uploads/${kosan.foto}`}
          width="100%"
        />

        <p><b>Alamat:</b> {kosan.alamat}</p>
        <p><b>Harga:</b> Rp {kosan.harga.toLocaleString()}</p>
        <p><b>Deskripsi:</b> {kosan.deskripsi}</p>

        <button onClick={onClose}>Tutup</button>
      </div>
    </div>
  );
}

const overlay = {
  position: "fixed",
  top: 0,
  left: 0,
  width: "100%",
  height: "100%",
  background: "rgba(0,0,0,.5)",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
};

const modal = {
  background: "#fff",
  padding: 20,
  borderRadius: 10,
  width: "90%",
  maxWidth: 500,
};
