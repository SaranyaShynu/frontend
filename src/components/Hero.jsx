import { ArrowDown } from "lucide-react";

function Hero() {
    return (
        <section className="hero" id="home">
            {/* Background overlay */}
            <div className="hero-overlay"></div>

            {/* Hero Content */}
            <div className="hero-content">
                <p className="hero-location">
                    KERALA,INDIA
                </p>

                <h1>
                    A little closer
                    <br />
                    to <em>nature</em>
                </h1>
                <p className="hero-description">
                    Misty mornings, winding tea trails and
                    mountain air. Your first taste of Munnar
                    starts here.
                </p>

                <a href="#highlights" className="hero-button">
                    Discover the Highlights
                    <ArrowDown size={16} />
                </a>
            </div>
        </section>
    )
}

export default Hero;