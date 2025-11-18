import { useCallback, useEffect, useState } from "react";
import "./App.css";
import { useDebounce } from "./hooks/useDebounce";

function App() {
  const [name, setName] = useState("");

  const callApi = useDebounce(
    useCallback((...args: unknown[]) => {
      console.log(...args);
    }, []),
    2000
  );

  useEffect(() => {
    callApi(name);
  }, [name, callApi]);

  return (
    <div>
      <input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
    </div>
  );
}

export default App;
