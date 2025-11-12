import "../../App.css"
import Cards from "../Cards"
import Hero from "../Hero"
import Footer from "../footer"

function Home() {
    return(
        <>
          <Hero />
          <Cards />{/* add css*/}
          <Footer />
        </>
    )
}

export default Home