// App.jsx
import React from "react";
import { ThemeProvider } from "./Context/ThemeProvider";
import Home from "./HomePage/Home";
import DemoRedux from "./Redux/DemoRedux";
import DemoToolkit from "./ReduxToolkit/DemoToolkit";

function App() {
  return <DemoToolkit />;
}

export default App;
