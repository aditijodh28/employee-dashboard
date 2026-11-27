
import { useState } from "react";

import Header from "./components/Header";
import Navbar from "./components/Navbar";
import SummaryCard from "./components/SummaryCard";

import "./App.css";

function App() {
  const [employees, setEmployees] = useState(50);
  const [tasks, setTasks] = useState(12);

  return (
    <div className="app">

      {/* Header Component */}
      <Header />

      {/* Navigation Component */}
      <Navbar />

      <main className="dashboard">

        <h1>Welcome to Dashboard</h1>
        <p>Here is your employee overview.</p>

        {/* Reusable Summary Cards */}
        <div className="cards">

          <SummaryCard
            title="Total Employees"
            value={employees}
          />

          <SummaryCard
            title="Active Employees"
            value={42}
          />

          <SummaryCard
            title="Pending Tasks"
            value={tasks}
          />

        </div>

        {/* Action Buttons */}
        <div className="actions">

          <button
            onClick={() =>
              setEmployees(prev => prev + 1)
            }
          >
            Add Employee
          </button>

          <button
            onClick={() =>
              setTasks(prev => Math.max(0, prev - 1))
            }
          >
            Complete One Task
          </button>

        </div>

      </main>

    </div>
  );
}

export default App;
