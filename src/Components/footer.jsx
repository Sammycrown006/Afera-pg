import Button from "./Button"
import { Link } from "react-router-dom"
import "./footer.css"
import { FaFacebook, FaInstagram, FaLinkedin, FaTwitter, FaTypo3 } from "react-icons/fa"

function Footer() {
    return(
        <div className="footer-container">
            <section className="footer-subscription">
                <p className="footer-subscription-heading">
                    Join the Adventure newsletter to recieve our best vacation deals
                </p>
                <p className="footer-subscription-text">
                    You can unsubscribe at any time.
                </p>
                <div className="input-areas">
                    <form action="">
                        <input type="email" name="email" placeholder="Your email"
                        className="footer-input" />
                        <Button buttonStyle="btn--outline">Subscribe</Button>
                    </form>
                </div>
            </section>
            <div className="footer-links">
                <div className="footer-links-wrapper">
                    <div className="footer-link-items">
                        <h2>About us</h2>
                        <Link to="/sign-up">How it works</Link>
                        <Link to="/">Testimonials</Link>
                        <Link to="/">Careers</Link>
                        <Link to="/">Investors</Link>
                        <Link to="/">Terms and Conditions</Link>
                    </div>
                    <div className="footer-link-items">
                        <h2>Contact us</h2>
                        <Link to="/sign-up">How it works</Link>
                        <Link to="/">Contact</Link>
                        <Link to="/">Destinations</Link>
                        <Link to="/">Support</Link>
                        <Link to="/">Sponsorship</Link>
                    </div>
                    <div className="footer-link-items">
                        <h2>Videos</h2>
                        <Link to="/sign-up">How it works</Link>
                        <Link to="/">Submit videos</Link>
                        <Link to="/">Ambassadors</Link>
                        <Link to="/">Agency</Link>
                        <Link to="/">Influencers</Link>
                    </div>
                    <div className="footer-link-items">
                        <h2>Social Media</h2>
                        <Link to="/sign-up">How it works</Link>
                        <Link to="/">Instagram</Link>
                        <Link to="/">Facebook</Link>
                        <Link to="/">Youtube</Link>
                        <Link to="/">Twitter</Link>
                    </div>
                    </div>
                    </div>
                <section className="social-media">
                    <div className="social-media-wrap">
                        <div className="footer-logo">
                            <Link to="/" className="social-logo">
                              AFERA
                              <FaTypo3 />
                            </Link>
                        </div>
                        <small className="website-rights">
                            AFERA @ 2025
                        </small>
                        <div className="social-icons">
                            <div className="social-icon-link">
                              <Link
                              to="/"
                              target="_blank"
                              aria-label="facebook"
                              className="social-logo"
                              >
                                <FaFacebook />
                              </Link>
                               <Link
                              to="/"
                              target="_blank"
                              aria-label="instagram"
                              className="social-logo"
                              >
                                <FaInstagram />
                              </Link>
                               <Link
                              to="/"
                              target="_blank"
                              aria-label="Twitter"
                              className="social-logo"
                              >
                                <FaTwitter />
                              </Link>
                               <Link
                              to="/"
                              target="_blank"
                              aria-label="linkedin"
                              className="social-logo"
                              >
                                <FaLinkedin />
                              </Link>
                        </div>
                        </div>
                    </div>
                </section>
            </div>
    )
}

export default Footer