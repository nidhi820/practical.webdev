import React, { useState } from "react";
import { UserContext } from "./UserContext";
import Child from "./Child";

function App() {

  // Counter State
  const [count, setCount] = useState(0);

  return (
    <UserContext.Provider value={"Harsh"}>

      <div>

        {/* Counter Application */}
        <h1>Counter Application</h1>

        <h2>Count: {count}</h2>

        <button onClick={() => setCount(count + 1)}>
          Increment
        </button>

        <button onClick={() => setCount(count - 1)}>
          Decrement
        </button>

        <button onClick={() => setCount(0)}>
          Reset
        </button>

        <hr />

        {/* Context API */}
        <h1>Context API Example</h1>

        <Child />

      </div>

    </UserContext.Provider>
  );
}

export default App;

