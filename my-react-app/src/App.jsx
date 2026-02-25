import "./App.css";
import Header from "./components/Header/Header";
import Footer from "./components/Footer/Footer";

function App() {
  return (
    <>
      <Header />
      <div style={{ padding: "40px", textAlign: "center" }}>
        <h2>Ласкаво просимо!</h2>
        <button
          style={{
            padding: "10px 20px",
            fontSize: "16px",
            backgroundColor: "#61dafb",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer"
          }}
        >
          Натисни мене
        </button>
      </div>
      <Footer />
    </>
  );
}

export default App;