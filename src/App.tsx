import { useState } from "react";
import "./App.css";
import Roadmap from "./myprogress";

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <Roadmap></Roadmap>
    </>
  );
}

export default App;
