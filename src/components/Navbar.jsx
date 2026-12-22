import { useState } from "react";
import { Menu, X, Leaf, ArrowRight } from "lucide-react";

function Navbar() {
    const [menuOpen, setMenuOpen] = useState(false);

    return (
        <header className="navbar">
            <a href="#home" className="logo">
                <Leaf size={20} />

                <span>
                    slowtravel
                    <small> THE MUNNAR GUIDE </small>
                    </span>
                    </a>

                    <button
                    className="menu-toggle"
                    onClick={() => setMenuOpen(!menuOpen)}
                    aria-label="Toggle navigation" >
                        {menuOpen ? <X /> : <Menu /> }
                        </button>

                        <nav className={menuOpen ? "nav-links active" : "nav-links"}>

                            <a href="#highlights" onClick={() =>setMenuOpen(false)}>
                                Highlights
                                </a>

                            <a href="#about" onClick={() =>setMenuOpen(false)}>
                                About
                                </a>

                            <a href="#contact" onClick={() =>setMenuOpen(false)}>
                                Contact
                                </a>
                            <a href="#highlights"
                            className="nav-button"
                            onClick={() =>setMenuOpen(false)}>
                                Explore Munnar <ArrowRight size={15} />
                                </a>

                            </nav>
                        </header>

    )
}

export default Navbar;