import { useState, useEffect } from "react"
import { Link } from "react-router-dom"
import { FaBars, FaBox, FaHome, FaPeopleArrows, FaServer, FaSign, FaSignInAlt, FaTimes, FaTypo3 } from "react-icons/fa"
import Button from "./Button.jsx"
import "./Navbar.css"
import { FaPerson } from "react-icons/fa6"


function Navbar() {
    
    const [click, setClick] = useState(true);
    const [button, setButton] = useState(true)
    const [menu, setMenu] = useState(true)

    const showButton = () => {
        if (window.innerWidth <= 960) {
            setButton(false)
        } else {
            setButton(true)
        }
    }
    const showMenu = () => {
        if (window.innerWidth <= 960) {
            setMenu(true)
        } else {
            setMenu(false)
        }
    }

    useEffect(() => {
        showButton();
    }, [])

    window.addEventListener("resize", showButton)
    window.addEventListener("resize", showMenu)


    const handleClick = () => setClick(!click);

    const closeMobileMenu = () => setClick(true);

    return (
        <>
        <nav className="nav-bar">
            <div className="nav-bar-container">
                <Link to="/" className="logo" onClick={closeMobileMenu}>
                  AFERA
                  <FaTypo3 className="logo-icon" />
                </Link>
                <ul className={click ? "nav-menu" : "nav-menu active"}>
                  <li className="nav-item">
                    <Link to="/" className="nav-links" onClick={closeMobileMenu}>
                    <FaHome className="logo-icon"/>
                    Home
                    </Link>
                  </li>
                  <li className="nav-item">
                    <Link to="/services" className="nav-links" onClick={closeMobileMenu}>
                     <FaPerson className="logo-icon"/>
                    Services
                    </Link>
                  </li>
                  <li className="nav-item">
                    <Link to="/products" className="nav-links" onClick={closeMobileMenu}>
                     <FaBox className="logo-icon"/>
                    Products
                    </Link>
                  </li>
                  <li className="nav-item">
                    <Link to="/sign-up" className="nav-links mobile" onClick={closeMobileMenu}>
                     <FaSignInAlt className="logo-icon"/>
                    SignUp
                    </Link>
                  </li>
                </ul>
                {button && <Button 
                children="SIGN UP"
                buttonStyle="btn--outline"
                path="/sign-up" />}
                {menu && 
                <div className="menu-bars" onClick={handleClick}>
                    {click ? <FaBars /> : <FaTimes />}
                </div>
                }
            </div>

        </nav>
        </>
    )
}

export default Navbar