import { CloudSun, Camera, Footprints } from "lucide-react";

function TravelTips() {
    const tips = [
        {
            icon: CloudSun,
            title: "Pack warm clothes",
            description:
            "Munnar can be chilly, especially during early mornings and evenings.",
        },
        {
            icon: Camera,
            title: "Carry your camera",
            description: 
            "Capture the beautiful tea gardens, mountains and misty landscapes.",
        },
        {
            icon: Footprints,
            title: "Wear comfortable shoes",
            description:
            "Choose comfortable footwear for walking and exploring nature.",
        },
    ];

    return (
        <section className="travel-tips" id="tips">
            <div className="tips-heading">
                <p className="section-label">TRAVEL SMART</p>
                <h2>Before you visit Munnar</h2>
                <p>A few simple tips for a comfortable first trip.</p>
            </div>

            <div className="tips-grid">
                {tips.map((tip,index)=>{
                    const Icon = tip.icon;

                    return (
                        <div className="tip-card" key={index}>
                            <div className="tip-icon">
                                <Icon size={26} strokeWidth={1.5} />
                            </div>

                            <h3>{tip.title}</h3>
                            <p>{tip.description}</p>
                            </div>
                    )
                })}
            </div>
        </section>
    )
}

export default TravelTips;