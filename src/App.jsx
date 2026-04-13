import { useState, useEffect } from 'react'

function App() {
  const [count, setCount] = useState(0)
  const [message, setMessage] = useState('')

  useEffect(() => {
    if (count === 0) {
      setMessage('Press a button!')
    } else if (count > 0) {
      setMessage('Going up!')
    } else {
      setMessage('Going down!')
    }
  }, [count])

  useEffect(() => {
    document.title = 'Counter: ' + count
  }, [count])

  function handleIncrement() {
    setCount(count + 1)
  }

  function handleDecrement() {
    setCount(count - 1)
  }

  function handleReset() {
    setCount(0)
  }

  return (
    <div style={{ textAlign: 'center', marginTop: '100px', fontFamily: 'Arial' }}>
      <h1>My Counter App</h1>
      <p>Using useState and useEffect hooks</p>

      <div style={{ fontSize: '80px', margin: '20px' }}>
        {count}
      </div>

      <p>{message}</p>

      <div style={{ marginTop: '20px' }}>
        <button onClick={handleDecrement} style={{ marginRight: '10px', padding: '10px 20px', fontSize: '18px' }}>
          -
        </button>
        <button onClick={handleReset} style={{ marginRight: '10px', padding: '10px 20px', fontSize: '18px' }}>
          Reset
        </button>
        <button onClick={handleIncrement} style={{ padding: '10px 20px', fontSize: '18px' }}>
          +
        </button>
      </div>
    </div>
  )
}

export default App
