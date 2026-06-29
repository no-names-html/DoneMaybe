import { useState } from "react";

import classes from "./App.module.css";
import Board from "./components/Board/Board";
import Header from "./components/Header/Header";

function App() {
  const [taskArr, setTaskArr] = useState([]);

  return (
    <div>
      <Header />
      <div className={classes.mainPage}>
        {/* <LeftMenu /> */}
        <Board taskArr={taskArr} />
      </div>
    </div>
  );
}

export default App;
