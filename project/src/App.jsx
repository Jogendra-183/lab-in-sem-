import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import StudentForm from "./components/StudentForm";
import "./App.css";

function App() {
  return (
    <Router>
      <div style={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}>
        <Navbar />
        <main style={{ display: "flex", alignItems: "center", justifyContent: "center", flex: 1, padding: 20 }}>
          <Routes>
            <Route path="/" element={<h1>Well Come to Homw Page</h1>} />
            <Route path="/studentform" element={<StudentForm />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
