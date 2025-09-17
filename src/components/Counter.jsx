import { useState } from "react";
const Counter = () => {
  const [counter, setCounter] = useState(0);
  const [message, setMessage] = useState("");

  const incrementer = () => {
    setCounter((prev) => prev + 1);
    setMessage(`Has clickeado ${counter + 1} veces`);
  };

  return (
    <div className="counter-app">
      <h2>Interative counter</h2>
      <p className="numero">{counter}</p>
      <button onClick={incrementer} className="btn-primary">
        Increment
      </button>
      {message && <p className="mensaje">{message}</p>}
    </div>
  );
};

export default Counter;
