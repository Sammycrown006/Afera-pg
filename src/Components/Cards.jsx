import CardItem from "./Carditem"
import "./Cards.css"
import bg from "../assets/bg-pics/Water-fall.jpg"
import bg2 from "../assets/bg-pics/flower-beach.jpg"
import bg3 from "../assets/bg-pics/j-temple.jpg"
import bg4 from "../assets/bg-pics/everest.jpg"
import bg5 from "../assets/bg-pics/sun-stream.jpg"


function Cards() {
    

    return(
        <div className="cards">
            <h1>Check out these Epic Destinations</h1>
            <div className="cards__container">
                <div className="cards__wrapper">
                    <ul className="cards__items">
                        <CardItem 
                        src={bg}
                        text="Explore the hidden waterfall deep inside the amazon jungle"
                        label="Adventure"
                        path="/card-page"
                        />
                        <CardItem 
                        src={bg2}
                        text="Explore the hidden waterfall deep inside the amazon jungle"
                        label="Adventure"
                        path="/card-page2"
                        />
                    </ul>
                    <ul className="cards__items">
                         <CardItem 
                        src={bg3}
                        text="Explore the hidden waterfall deep inside the amazon jungle"
                        label="Adventure"
                        path="/card-page3"
                        />
                        <CardItem 
                        src={bg4}
                        text="Explore the hidden waterfall deep inside the amazon jungle"
                        label="Adventure"
                        path="/card-page4"
                        />
                        <CardItem 
                        src={bg5}
                        text="Explore the hidden waterfall deep inside the amazon jungle"
                        label="Adventure"
                        path="/card-page5"
                        />
                    </ul>
                </div>
            </div>
        </div>
    )
}

export default Cards