
import { BrowserRouter, Routes, Route, Link, useNavigate, useLocation } from "react-router-dom";
import { useState } from "react";
import "./App.css";

function Home() {
  return (
    <div className="container">
      <h1>BMI Calculator</h1>
      <p>Calculate your Body Mass Index</p>
      <Link to="/bmi" className="btn">Start</Link>
    </div>
  );
}

function BMI() {
  const [height, setHeight] = useState("");
  const [weight, setWeight] = useState("");
  const navigate = useNavigate();

  function calculate(e) {
    e.preventDefault();

    if (height <= 0 || weight <= 0) {
      alert("Enter valid details");
      return;
    }

    navigate(`/result?height=${height}&weight=${weight}`);
  }

  return (
    <div className="container">
      <h2>Enter Your Details</h2>

      <form onSubmit={calculate}>
        <input type="number" placeholder="Height in cm"
          value={height} onChange={e => setHeight(e.target.value)} />

        <input type="number" placeholder="Weight in kg"
          value={weight} onChange={e => setWeight(e.target.value)} />

        <button className="btn">Calculate BMI</button>
      </form>
    </div>
  );
}

function Result() {
  const location = useLocation();
  const navigate = useNavigate();
  const params = new URLSearchParams(location.search);

  const h = Number(params.get("height"));
  const w = Number(params.get("weight"));

  if (!h || !w) {
    return (
      <div className="container">
        <h2>Enter your details first</h2>
        <button className="btn" onClick={() => navigate("/bmi")}>
          Go Back
        </button>
      </div>
    );
  }

  const bmi = w / ((h / 100) ** 2);

  let status = "Obese";

  if (bmi < 18.5) status = "Underweight";
  else if (bmi < 25) status = "Normal Weight";
  else if (bmi < 30) status = "Overweight";

  return (
    <div className="container">
      <h2>Your BMI Result</h2>
      <h1>{bmi.toFixed(2)}</h1>
      <h3>{status}</h3>

      <button className="btn" onClick={() => navigate("/bmi")}>
        Calculate Again
      </button>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/bmi" element={<BMI />} />
        <Route path="/result" element={<Result />} />
      </Routes>
    </BrowserRouter>
  );
}
