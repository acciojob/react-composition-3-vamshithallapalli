import React from "react";
import "./../styles/App.css";
import Tooltip from "./Tooltip";
const App = () => {
  return (
    <div className="app">
      {/* Do not remove the main div */}
      <h1>React Tooltip Example</h1>

      <Tooltip text="This is a tooltip for text">
        <p>Hover over this paragraph</p>
      </Tooltip>

      <Tooltip text="Tooltip on a button">
        <button>Hover me</button>
      </Tooltip>

      <Tooltip text="Another tooltip example">
        <span style={{ textDecoration: "underline", cursor: "pointer" }}>
          Hover over this text
        </span>
      </Tooltip>
    </div>
  );
};

export default App;
