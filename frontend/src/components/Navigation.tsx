import { useActiveSection } from '@/hooks/useActiveSection';
import { Menu, X } from 'lucide-react';
import { useState, useEffect } from 'react';

const NAV_LINKS = [
    { id: 'hero', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'projects', label: 'Projects' },
    { id: 'contact', label: 'Contact' },
];

function scrollToSection(id: string) {
    const el = document.getElementById(id);
    if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
}

export default function Navigation() {
    const activeSection = useActiveSection();
    const [scrolled, setScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const handleNavClick = (id: string) => {
        scrollToSection(id);
        setMenuOpen(false);
    };

    return (
        <header
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 nav-blur ${
                scrolled
                    ? 'bg-charcoal-900/90 border-b border-charcoal-700/60 shadow-card-dark'
                    : 'bg-transparent'
            }`}
        >
            <nav className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
                {/* Logo */}
                <button
                    onClick={() => handleNavClick('hero')}
                    className="font-serif text-xl font-bold text-gradient-gold tracking-tight focus:outline-none"
                    aria-label="Go to top"
                >
                    Portfolio
                </button>

                {/* Desktop links */}
                <ul className="hidden md:flex items-center gap-1">
                    {NAV_LINKS.map(({ id, label }) => (
                        <li key={id}>
                            <button
                                onClick={() => handleNavClick(id)}
                                className={`relative px-4 py-2 text-sm font-medium tracking-wide transition-colors duration-200 rounded-sm focus:outline-none group ${
                                    activeSection === id
                                        ? 'text-gold'
                                        : 'text-charcoal-200 hover:text-charcoal-50'
                                }`}
                            >
                                {label}
                                <span
                                    className={`absolute bottom-0 left-4 right-4 h-px bg-gold transition-transform duration-300 origin-left ${
                                        activeSection === id ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                                    }`}
                                />
                            </button>
                        </li>
                    ))}
                </ul>

                {/* Mobile menu button */}
                <button
                    className="md:hidden p-2 text-charcoal-200 hover:text-charcoal-50 focus:outline-none"
                    onClick={() => setMenuOpen((v) => !v)}
                    aria-label="Toggle menu"
                >
                    {menuOpen ? <X size={22} /> : <Menu size={22} />}
                </button>
            </nav>

            {/* Mobile dropdown */}
            {menuOpen && (
                <div className="md:hidden bg-charcoal-900/95 border-b border-charcoal-700/60 nav-blur">
                    <ul className="max-w-6xl mx-auto px-6 py-4 flex flex-col gap-1">
                        {NAV_LINKS.map(({ id, label }) => (
                            <li key={id}>
                                <button
                                    onClick={() => handleNavClick(id)}
                                    className={`w-full text-left px-4 py-3 text-sm font-medium tracking-wide rounded-sm transition-colors duration-200 focus:outline-none ${
                                        activeSection === id
                                            ? 'text-gold bg-gold/10'
                                            : 'text-charcoal-200 hover:text-charcoal-50 hover:bg-charcoal-700/40'
                                    }`}
                                >
                                    {label}
                                </button>
                            </li>
                        ))}
                    </ul>
                </div>
            )}
        </header>
    );
}
