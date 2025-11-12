
import './App.css'
import Navbar from "./Components/Navbar.jsx"
import { BrowserRouter as Router, Routes, Route, Link  } from "react-router-dom"
import Home from './Components/pages/Home.jsx'
import Products from './Components/pages/Products.jsx'
import Services from './Components/pages/Services.jsx'
import SignUp from './Components/pages/Sign-up.jsx'
import CardPage from './Components/pages/Card-page.jsx'
import CardPage2 from './Components/pages/Card-page2.jsx'
import CardPage3 from './Components/pages/Card-page3.jsx'
import CardPage4 from './Components/pages/Card-page4.jsx'
import CardPage5 from './Components/pages/Card-page5.jsx'

function App() {

  return (
    <>
    <Router>
     <Navbar />
     <Routes>
      <Route path='/' exact Component={Home}/>
      <Route path='/services' exact Component={Services}/>
      <Route path='/products' exact Component={Products}/>
      <Route path='/sign-up' exact Component={SignUp}/>
       <Route path='/card-page' exact Component={CardPage}/>
       <Route path='/card-page2' exact Component={CardPage2}/>
       <Route path='/card-page3' exact Component={CardPage3}/>
        <Route path='/card-page4' exact Component={CardPage4}/>
         <Route path='/card-page5' exact Component={CardPage5}/>
     </Routes>
    </Router>
    </>
  )
}

export default App
