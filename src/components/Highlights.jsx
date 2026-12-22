function Highlights()  {
    const places=[
        {
            id:1,
            name:"Eravikulam National Park",
            description:
            "Explore beautiful green hills and enjoy the natural beauty of the Western Ghats.",
            image:
            "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR6qYq4a6nEVWoX2CUbN2B4rfGv-mQcEOc-79fu238ZSQ&s=10",
            number: "01",
        },
        {
            id:2,
            name:"Mattupetty Dam",
            description:
            "Enjoy peaceful lake views surrounded by mountains and greenery.",
            image:
            "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ5fpO5HARFnfJwoWfOXmHYSHCuvH_sJ279T0nOSydGfJfEUexZ_rSkZzM&s=10",
            number: "02"
        },
        {
            id:3,
            name:"Tea Platations",
            description:
            "Discover Munnar's famous tea gardens and enjoy the refreshing mountain scenery",
            image:"https://d2rdhxfof4qmbb.cloudfront.net/wp-content/uploads/2024/05/munnar-4769654_1280-1024x682.jpg",
            number: "03"
        },
    ];

    return (
        <section className="highlights" id="highlights">
            <div className="highlights-heading">
                <p className="section-label">EXPLORE THE BEST</p>
                <h2>Must-see places in Munnar</h2>
                <p>
                    A few beautiful places to make your first 
                    visit unforgettable.
                </p>
            </div>

            <div className="highlights-grid">
                {places.map((place) => (
                    <div className="highlight-card" key={place.id}>
                        <div className="highlight-image">
                            <img src={place.image} alt={place.name} />
                            <span>{place.number}</span>
                        </div>
                        <div className="highlight-info">
                            <h3>{place.name}</h3>
                            <p>{place.description}</p>
                        </div>
                        </div>
                ))}
            </div>
        </section>
    )
}

export default Highlights;