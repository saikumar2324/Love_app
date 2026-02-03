import { useState } from "react";

const herName = "Chinnu"; 

export default function Valentine() {
  const [accepted, setAccepted] = useState(false);
  const [moved, setMoved] = useState(false);
  const [noPos, setNoPos] = useState({ top: "0px", left: "0px" });

  const moveNo = () => {
    setMoved(true);
    const top = Math.random() * 120;
    const left = Math.random() * 180;
    setNoPos({ top: `${top}px`, left: `${left}px` });
  };

  return (
    <div style={styles.page}>
      {/* floating hearts */}
      <div style={styles.hearts}>
        {Array.from({ length: 20 }).map((_, i) => (
          <span key={i} style={styles.heart}>❤️</span>
        ))}
      </div>

      {!accepted ? (
        <div style={styles.card}>
          <h1 style={styles.title}>Will you be my Valentine? 💖</h1>

          {/* BUTTON CONTAINER */}
          <div style={styles.btnWrap}>
            <button style={styles.yesBtn} onClick={() => setAccepted(true)}>
              Yes 💕
            </button>

            <button
              style={{
                ...styles.noBtn,
                position: moved ? "absolute" : "relative",
                top: moved ? noPos.top : "0",
                left: moved ? noPos.left : "0",
              }}
              onMouseEnter={moveNo}
              onTouchStart={moveNo} // mobile
            >
              No 😜
            </button>
          </div>
        </div>
      ) : (
        <div style={styles.card}>
          <h1 style={styles.title}>
            {herName}, you just made my heart smile ❤️
          </h1>

          <p style={styles.text}>
            Of all the choices in this world,<br />
            you chose <b>me</b> — and that’s my favorite one.<br /><br />

            Every laugh, every moment, every dream<br />
            feels better with you beside me.<br /><br />

            Today and always…<br />
            <b>be mine, {herName} 💕</b>
          </p>

          <div style={styles.photos}>
            <img src="/pic1.jpg" alt="Me" style={styles.photo} />
            <img src="/pic2.jpg" alt="You" style={styles.photo} />
          </div>

          <p style={styles.footer}>Me + You = Always ❤️</p>
        </div>
      )}
    </div>
  );
}

const styles = {
  page: {
    height: "100vh",
    background: "linear-gradient(135deg, #ff9a9e, #fad0c4)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    overflow: "hidden",
    position: "relative",
    fontFamily: "Segoe UI, sans-serif",
  },
  hearts: {
    position: "absolute",
    inset: 0,
    zIndex: 0,
  },
  heart: {
    position: "absolute",
    bottom: "-20px",
    left: `${Math.random() * 100}%`,
    animation: "float 10s linear infinite",
    opacity: 0.7,
  },
  card: {
    background: "white",
    padding: "35px 25px",
    borderRadius: "20px",
    textAlign: "center",
    width: "90%",
    maxWidth: "360px",
    boxShadow: "0 20px 40px rgba(0,0,0,0.25)",
    zIndex: 1,
  },
  title: {
    color: "#ff4d6d",
  },
  btnWrap: {
    marginTop: 30,
    display: "flex",
    justifyContent: "center",
    gap: "20px",
    position: "relative", // IMPORTANT
    height: "60px",
  },
  yesBtn: {
    padding: "12px 30px",
    borderRadius: "30px",
    border: "none",
    background: "#ff4d6d",
    color: "#fff",
    fontSize: "16px",
    cursor: "pointer",
  },
  noBtn: {
    padding: "12px 25px",
    borderRadius: "30px",
    border: "none",
    background: "#ddd",
    fontSize: "16px",
    cursor: "pointer",
  },
  text: {
    marginTop: 20,
    fontSize: "15px",
    lineHeight: "1.6",
    color: "#444",
  },
  photos: {
    display: "flex",
    justifyContent: "center",
    gap: "15px",
    marginTop: "25px",
  },
  photo: {
    width: "90px",
    height: "90px",
    borderRadius: "50%",
    objectFit: "cover",
  },
  footer: {
    marginTop: 15,
    color: "#ff4d6d",
    fontWeight: "bold",
  },
};
