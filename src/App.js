import { useState } from "react"

export default function App() {
  return <Count />
}


function Count() {
  const [count, setCount] = useState(0);
  const [step, setStep] = useState(1);

  function handleIncreaseCount() {
    setCount(count + step);
  }

  function handleDecreaseCount() {
    setCount(count - step);
  }

  function handleIncreaseStep() {
    setStep(step + 1);
  }

  function handleDecreaseStep() {
    setStep(step - 1);
  }

  function handleReset() {
    setCount(0);
    setStep(1);
  }

  const date = new Date();
  date.setDate(date.getDate() + count)

  return <>
    <div>
      <button onClick={handleDecreaseStep}>-</button>
      <span>Step: {step}</span>
      <button onClick={handleIncreaseStep}>+</button>
    </div>

    <div>
      <button onClick={handleDecreaseCount}>-</button>
      <span>Count: {count}</span>
      <button onClick={handleIncreaseCount}>+</button>
    </div>

    <p>
      <span>{count === 0 ? 'Today is ' : count > 0 ? `${count} days from today is ` : `${Math.abs(count)} days ago was`}</span>
      <span>{date.toDateString()}</span>
    </p>


    <div>
      <button onClick={handleReset}>Reset</button>
    </div>
  </>
}
