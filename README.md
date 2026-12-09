# Ex06 BMI Calculator
## Date: 09/12/2026
## Nmae: Mohammed Zubair R
## Reg No: 212225040252

## AIM
To develop a responsive and interactive Body Mass Index (BMI) Calculator using React that allows users to input their height and weight, and calculates their BMI to categorize their health status (e.g., Underweight, Normal, Overweight, Obese).

## DESIGN STEPS

### STEP 1: Initialize React Project

<li>Create a new React app using create-react-app.</li>
<li>Install React Router using:</li>
npm install react-router-dom

### STEP 2: Set Up Routing

Create routing structure with react-router-dom:

<li>Home route (/) – Intro or Navigation</li>

<li>BMI Calculator route (/bmi)</li>

<li>Result route (/result)</li>

### STEP 3: Design the BMI Form Page

<li>Create a form to accept Height (in cm or m) and Weight (in kg).</li>

<li>On form submit, navigate to the result page with entered values via URL query params or context/state.</li>

## STEP 4: Handle Input Validation

<li>Check if height and weight are valid numbers.</li>

<li>Optionally, show error messages for invalid inputs.</li>

### STEP 5: Perform BMI Calculation

<li>In the result component:

<li>Extract height and weight from the route (URL or passed state).</li>

<li>Apply the BMI formula:</li>

![image](https://github.com/user-attachments/assets/ec785506-c96b-489e-8783-fb1a5d36101a)
​
 
<li>Convert height from cm to m if needed.</li></li>

### STEP 6: Display Result

<li>Show calculated BMI.</li>

<li>Show category based on BMI range:

<li>Underweight, Normal, Overweight, Obese, etc.</li></li>

### STEP 7: Navigation Options

<li>Provide a button to go back to the BMI form to calculate again.</li>

### STEP 8: Enhancements

<li>Add styling using CSS or Tailwind.</li>

## PROGRAM
App.jsx
```jsx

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
```
App.css
```css

body {
  margin: 0;
  font-family: Arial;
  background: #f2f2f2;
}

.container {
  width: 350px;
  margin: 100px auto;
  padding: 30px;
  background: white;
  text-align: center;
  border-radius: 12px;
  box-shadow: 0 4px 10px #ccc;
}

input {
  width: 90%;
  padding: 12px;
  margin: 10px 0;
  border: 1px solid #ccc;
  border-radius: 6px;
}

.btn {
  display: inline-block;
  padding: 12px 20px;
  margin-top: 15px;
  background: #007bff;
  color: white;
  border: none;
  border-radius: 6px;
  text-decoration: none;
  cursor: pointer;
}

.btn:hover {
  background: #0056b3;
}
```
main.jsx
```jsx
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import "./App.css";

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
```


## OUTPUT
![alt text](image.png)
![alt text](image-1.png)
![alt text](image-2.png)



## RESULT
The BMI Calculator successfully takes user input for height and weight, performs the BMI calculation in real-time using React state and event handling, and displays the BMI value along with the corresponding health category.
