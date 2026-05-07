
import { UserContext } from "./UserContext";
import Child from "./Child";

function App() {
  return (
    <UserContext.Provider value={"Nidhi"}>
      <Child />
    </UserContext.Provider>
  );
}

export default App;