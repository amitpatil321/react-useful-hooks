import "./App.css";
import useBattery from "./hooks/useBattery";

function App() {
  const { charging, level } = useBattery();

  return (
    <>
      {charging ? "Charging" : "Not charging"}
      <h3>{level}</h3>
    </>
  );
}

export default App;
