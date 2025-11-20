import { useEffect } from "react";
import "./App.css";
import { useOnline } from "./hooks/useOnline";

function App() {
  const online = useOnline();

  useEffect(() => {
    console.log(online);
  }, [online]);

  return <div>Hello</div>;
}

export default App;
