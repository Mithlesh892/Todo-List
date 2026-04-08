import { useState } from "react";
import Create from "./Components/Create";
import Read from "./Components/Read";
const App = () => {
  const [todos, settodos] = useState([
    {
      id: 1,
      title: "Kuch kaam kar le..",
      isCompleted: false,
    },
  ]);

  return (
    <div className="min-h-screen bg-red-100 py-10 display flex ">
      <Create todos={todos} settodos={settodos} />
      <Read todos={todos} settodos={settodos} />
    </div>
  );
};

export default App;
