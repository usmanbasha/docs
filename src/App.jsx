import React from 'react'
import Background from './Component/Background'
import Forground from './Component/Forground'

const App = () => {
  return (
    <div className='w-full h-screen bg-zinc-800'>
      <Background/>
      <Forground/>
    </div>
  )
}

export default App