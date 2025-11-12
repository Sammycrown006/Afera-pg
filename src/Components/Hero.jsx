import Button from "./Button"
import "../App.css"
import "./Hero.css"

function Hero() {
    return (
        <div className="hero-container">
            <h1>ADVENTURE AWAITS</h1>
            <p>What are you waiting for?</p>
            <div className="hero-btns">
                <Button
                className="btns"
                buttonStyle="btn--outline"
                buttonSize="btn--large"
                >GET STARTED</Button>``
                <Button
                className="btns"
                buttonStyle="btn--outline"
                buttonSize="btn--large"
                >WATCH TRAILER</Button>
            </div>
        </div>
    )
}

export default Hero