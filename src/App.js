import React from "react";
import AddTask from "./components/AddTask";
import ListTask from "./components/ListTask";

const App = () => {
    return (
        <div className="app-container">
            <h1>ToDo App Redux + JSX</h1>
            <AddTask />
            <ListTask />
        </div>
    );
};

export default App;
