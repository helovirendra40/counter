/*
  React Counter App with Prompt on Load (No localStorage for Name)

  - On page load, prompts the user to enter their name
  - Name is displayed above the counter (not saved in localStorage)
  - Counter increments and resets
  - Only counter value is persisted in localStorage
*/

import React, { useState, useEffect } from 'react';

export default function CounterApp() {
  const getSavedCount = () => {
    try {
      const v = localStorage.getItem('myCounterValue');
      return v !== null ? parseInt(v, 10) : 0;
    } catch (e) {
      return 0;
    }
  };

  const [count, setCount] = useState(getSavedCount);
  const [label, setLabel] = useState('');

  // Prompt on first load (name not stored in localStorage)
  useEffect(() => {
    const userInput = window.prompt("Enter your name:", "");
    if (userInput !== null && userInput.trim() !== "") {
      setLabel(userInput.trim());
    }
  }, []);

  // Persist only counter value
  useEffect(() => {
    try {
      localStorage.setItem('myCounterValue', String(count));
    } catch (e) {
      // ignore
    }
  }, [count]);

  const increment = () => setCount(c => c + 1);
  const reset = () => setCount(0);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow p-6">
        <div className="text-center mb-4">
          <h3 className="text-sm text-gray-500 mb-1">{label ? label : 'No name entered'}</h3>
          <div className="text-6xl font-bold my-2 numberCount" aria-live="polite">{count}</div>
        </div>

        <div className="flex gap-3" style={{ 'gap': '0.75rem', 'display': 'flex' }}>
          <button style={{}} onClick={increment} className="flex-1 incBtn py-2 rounded-lg bg-indigo-500 text-white font-semibold hover:bg-indigo-600 focus:outline-none">
            Click
          </button>
          <button onClick={reset} className="py-2 resetBtn px-4 rounded-lg bg-gray-200 hover:bg-gray-300 focus:outline-none">
            <img width="30" height="30" src="https://img.icons8.com/ios/100/recurring-appointment.png" alt="recurring-appointment"/>
          </button>
        </div>

        
      </div>
    </div>
  );
}