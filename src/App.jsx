import { useState } from "react"
function App() {

  // Counter State
  const [count, setCount] = useState(0)

  // Dark mode state
  const [isDark, setIsDark] = useState(false)
  

  return (
    <>
      <h1>React State Playground</h1>

      <h2>Count: {count}</h2>

      <button onClick={() => setCount(count + 1)}>Increase</button>
      <button onClick={() => setCount(count - 1)}>Decrease</button>
      <button onClick={() => setCount(0)}>Reset</button>

      <button onClick = {() => setIsDark(!isDark)}>
        Toggle Theme
      </button>
      
      <div
        style={{
          background: isDark ? "black" : "white",
          padding: "20px",
          marginTop: "20px",
        }}
      ></div>

    </>
  )
}

export default App;