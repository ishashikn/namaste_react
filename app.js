import React from "react";
import ReactDOM from "react-dom/client";

/*
const heading = document.getElementById("heading");
heading.innerText="Hello world from Js";
*/

const heading = React.createElement("h1",{},"Hello world from react");
const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(heading);