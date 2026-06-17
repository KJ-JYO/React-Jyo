import React from 'react'
import Contactpage from './components/Contactpage'

const App = () => {
  return (
   <>
   <BrowserRouter>
   <nav>
    <Link to="/">home<Link>|
    <Link to="/about">about<Link>|
    <Link to="/contact">contact<Link>
   </nav>
   <Routes>
    
    <Routes>
      <Route path="/" element={<Homepage></Homepage>}/>
      <Route path="/about" element={<Aboutpage></Aboutpage>}/>
      <Route path="/contact" element={<Contactpage></Contactpage>}/>
    </Routes>   
   
   
   </BrowserRouter>
   </>
  )
}

export default App