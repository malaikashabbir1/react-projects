import React from 'react'
import Card from './components/card'
import Navbar from './components/navbar'
import Footer from  './components/footer'


const App = () => {
  return (
    <>
    <Navbar />
    <Card />
    <div className='cardName'>
      <h1> MONDAY 8TH DECEMBER 2025</h1>
      <p>I have not gone to university today. I decided to wakeup early and will study but I was too sleepy. I woke up at 9AM. May Allah Help me in finishing my tasks today. AMEEN</p>
    </div>
    <Card />
    <Footer />
 
   
    </>
  )
}

export default App
