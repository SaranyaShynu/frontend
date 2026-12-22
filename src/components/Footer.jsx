import { MapPin, ArrowUp } from "lucide-react";

function Footer() {
    return (
        <footer className="footer" id="contact">
            <div className="footer-content">
                <div className="footer-brand">
                    <h2>MUNNAR<span>.</span></h2>
                    <p>
                        Discover the beauty of nature.
                        Experience the peaceful hills of Kerala.
                    </p>
                </div>

                <div className="footer-links">
                    <h3>Explore</h3>
                    <a href="#home">Home</a>
                    <a href="#about">About Munnar</a>
                    <a href="#highlights">Highlights</a>
                    <a href="#tips">Travel Tips</a>
                </div>

                <div className="footer-location">
                    <h3>Location</h3>
                    <p>
                        <MapPin size={16} />
                        Munnar, Kerala, India
                    </p>
                </div>
            </div>

            <div className="footer-bottom">
                <p>© 2026 Munnar Travel Guide. All rights reserved.</p>

                <a href="#home" className="back-to-top">
                    Back to top <ArrowUp size={15} />
                </a>
            </div>
        </footer>
    )
}

export default Footer;