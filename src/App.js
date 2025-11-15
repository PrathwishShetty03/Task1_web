import React, { useState, useRef, useMemo, useCallback } from "react";
import "./App.css";

function App() {
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [expenses, setExpenses] = useState([]);

  const titleRef = useRef();

  const addExpense = useCallback(() => {
    if (!title || !amount) return;

    const newExpense = {
      id: Date.now(),
      title,
      amount: Number(amount),
      date: new Date().toLocaleString(), 
    };

    setExpenses((prev) => [...prev, newExpense]);

    setTitle("");
    setAmount("");

    titleRef.current.focus();
  }, [title, amount]);

  
  const deleteExpense = (id) => {
    setExpenses(expenses.filter((exp) => exp.id !== id));
  };

  
  const totalExpense = useMemo(() => {
    return expenses.reduce((sum, exp) => sum + exp.amount, 0);
  }, [expenses]);

  return (
    <div className="container">

      <h1 className="title">💳 Expense Tracker</h1>

      <div className="form">
        <input
          ref={titleRef}
          type="text"
          placeholder="Enter expense title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <input
          type="number"
          placeholder="Enter amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />

        <button onClick={addExpense} className="add-btn">
          Add Expense
        </button>
      </div>

      <h2 className="total">Total: ₹{totalExpense}</h2>

      <div className="list">
        {expenses.map((exp) => (
          <div className="card" key={exp.id}>
            <div>
              <h3>{exp.title}</h3>
              <p className="amount">₹{exp.amount}</p>
              <p className="date">{exp.date}</p>
            </div>

            <button className="delete-btn" onClick={() => deleteExpense(exp.id)}>
              DELETE
            </button>
          </div>
        ))}
      </div>

    </div>
  );
}

export default App;
