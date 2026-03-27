import { useState } from 'react'

import AppRouter from './router/AppRouter'
import axios from 'axios'

//import './App.css'
      

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <AppRouter></AppRouter>
    </>
  )
}

export default App
