import "./App.css";
import PlotTemp from "./components/PlotTemp";
import Booking from "./components/Booking";

function App() {
  return (
    <div style={{ textAlign: "center" }}>
      <h1 className="title">raju's React Application</h1>
      <p className="subtitle">Real Estate App</p>

      <PlotTemp />
      <Booking />
    </div>
  );
}

export default App;