import "./App.css";
import { useClickRef } from "./hooks/useClickRef";

function App() {
  const handleClick = () => {
    console.log("Button clicked!");
  };

  const clickRef = useClickRef<HTMLButtonElement>(handleClick);

  return (
    <div>
      <button ref={clickRef}>Click me!</button>
    </div>
  );
}

export default App;
