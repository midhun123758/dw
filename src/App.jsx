import { useState } from 'react'

function App() {
  const [colur,setColour] = useState("black")
  return (
      <div style={{backgroundColor:colur, height: '100vh', width:"100vh"} }>
       <button onClick={()=>(colur==="black"?setColour("white"):setColour("black"))}><h1>Click</h1></button>
      </div>
  
  )
}
export default App
