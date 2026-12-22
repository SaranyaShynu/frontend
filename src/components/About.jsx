function About() {
    return (
        <section className="about" id="about">
            <div className="about-content">
                <p className="section-label">DISCOVER MUNNAR</p>

                <h2>
                    Where the mountains
                    <br />
                    meet the <em>clouds.</em>
                </h2>

                <p className="about-description">
                    Nesled in the Western Ghats of Kerala,
                    Munnar is a beautiful hill station known
                    for its rolling tea plantations, misty
                    mountains and peaceful atmosphere.
                </p>

                <p className="about-description">
                    Whether you love nature, photography or 
                    simply relaxing, Munnar offers a refreshing
                    escape from everyday life.
                </p>
            </div>

            <div className="about-image">
                <img 
                  src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcShwc_Ac5evM5h0AkRxLilw_Ne2ntXgzDL7kYTo8MI8axBGyxh9r9jV6cs&s=10"
                  alt="Beautiful green tea plantations in Munnar"
                />
            </div>
        </section>
    )
}

export default About;