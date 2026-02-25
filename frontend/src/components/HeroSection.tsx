import { ArrowDown } from 'lucide-react';

function scrollToSection(id: string) {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

export default function HeroSection() {
    return (
        <section
            id="hero"
            className="relative min-h-screen flex items-center justify-center overflow-hidden"
        >
            {/* Background image */}
            <div
                className="absolute inset-0 bg-cover bg-center bg-no-repeat"
                style={{ backgroundImage: "url('/assets/generated/hero-bg.dim_1440x900.png')" }}
            />
            {/* Overlay gradient */}
            <div className="absolute inset-0 bg-gradient-to-b from-charcoal-950/70 via-charcoal-950/50 to-charcoal-950/90" />

            {/* Content */}
            <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
                {/* Avatar */}
                <div className="mb-8 flex justify-center animate-fade-in" style={{ animationDelay: '0.1s', opacity: 0 }}>
                    <div className="relative">
                        <div className="w-32 h-32 md:w-40 md:h-40 rounded-full overflow-hidden border-2 border-gold/40 shadow-gold-glow">
                            <img
                                src="/assets/generated/avatar-placeholder.dim_400x400.png"
                                alt="Profile photo"
                                className="w-full h-full object-cover"
                            />
                        </div>
                        {/* Gold ring decoration */}
                        <div className="absolute -inset-1.5 rounded-full border border-gold/20 pointer-events-none" />
                    </div>
                </div>

                {/* Name */}
                <h1
                    className="font-serif text-5xl md:text-7xl font-bold mb-4 animate-fade-up"
                    style={{ animationDelay: '0.25s', opacity: 0 }}
                >
                    <span className="text-charcoal-50">Your </span>
                    <span className="text-gradient-gold">Name</span>
                </h1>

                {/* Tagline */}
                <p
                    className="text-charcoal-200 text-lg md:text-xl font-light tracking-wide mb-3 animate-fade-up"
                    style={{ animationDelay: '0.4s', opacity: 0 }}
                >
                    Designer · Developer · Creator
                </p>

                <p
                    className="text-charcoal-300 text-base md:text-lg max-w-xl mx-auto mb-10 leading-relaxed animate-fade-up"
                    style={{ animationDelay: '0.55s', opacity: 0 }}
                >
                    I craft beautiful digital experiences that blend thoughtful design with clean, purposeful code.
                </p>

                {/* CTA */}
                <div
                    className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-up"
                    style={{ animationDelay: '0.7s', opacity: 0 }}
                >
                    <button
                        onClick={() => scrollToSection('projects')}
                        className="group inline-flex items-center gap-2 bg-gold text-charcoal-950 font-semibold px-8 py-3.5 rounded-sm text-sm tracking-widest uppercase hover:bg-gold-light transition-all duration-300 shadow-gold-glow hover:shadow-lg"
                    >
                        View My Work
                        <ArrowDown size={16} className="group-hover:translate-y-0.5 transition-transform duration-200" />
                    </button>
                    <button
                        onClick={() => scrollToSection('contact')}
                        className="inline-flex items-center gap-2 border border-charcoal-500 text-charcoal-200 font-medium px-8 py-3.5 rounded-sm text-sm tracking-widest uppercase hover:border-gold/50 hover:text-charcoal-50 transition-all duration-300"
                    >
                        Get In Touch
                    </button>
                </div>
            </div>

            {/* Scroll indicator */}
            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-charcoal-400 animate-bounce">
                <span className="text-xs tracking-widest uppercase">Scroll</span>
                <ArrowDown size={14} />
            </div>
        </section>
    );
}
