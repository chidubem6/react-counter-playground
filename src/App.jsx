import { useState } from "react"
function App() {

  // Counter State
  const [count, setCount] = useState(0)

  // Dark mode state
  const [isDark, setIsDark] = useState(false)
  
  // Text input state
  const [textInput, setTextInput] = useState("")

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
          margin: "20px",
        }}
      ></div>

      <input type="text" value={textInput} onChange={(e) => setTextInput(e.target.value)}></input>
      <p>You typed:{textInput} </p>

    </>
  )
}

export default App;