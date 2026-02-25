const skills = [
    'React', 'TypeScript', 'Node.js', 'Next.js',
    'Tailwind CSS', 'Figma', 'UI/UX Design', 'GraphQL',
    'PostgreSQL', 'Docker', 'Git', 'REST APIs',
];

export default function AboutSection() {
    return (
        <section id="about" className="py-28 md:py-36 bg-charcoal-900">
            <div className="max-w-6xl mx-auto px-6">
                <div className="grid md:grid-cols-2 gap-16 items-center">
                    {/* Left: Text */}
                    <div>
                        <p className="text-gold text-sm font-medium tracking-[0.2em] uppercase mb-4">
                            About Me
                        </p>
                        <h2 className="font-serif text-4xl md:text-5xl font-bold text-charcoal-50 mb-6 leading-tight">
                            Passionate about building things that matter
                        </h2>
                        <div className="space-y-4 text-charcoal-200 leading-relaxed">
                            <p>
                                Hi! I'm a full-stack developer and designer with a passion for creating elegant, user-centered digital products. I believe great software is born at the intersection of thoughtful design and solid engineering.
                            </p>
                            <p>
                                With several years of experience across startups and agencies, I've had the privilege of working on products used by thousands of people. I love turning complex problems into simple, beautiful solutions.
                            </p>
                            <p>
                                When I'm not coding, you'll find me exploring new design trends, contributing to open source, or enjoying a good cup of coffee.
                            </p>
                        </div>
                    </div>

                    {/* Right: Skills */}
                    <div>
                        <p className="text-gold text-sm font-medium tracking-[0.2em] uppercase mb-6">
                            Skills & Technologies
                        </p>
                        <div className="flex flex-wrap gap-2.5">
                            {skills.map((skill) => (
                                <span key={skill} className="skill-tag">
                                    {skill}
                                </span>
                            ))}
                        </div>

                        {/* Stats */}
                        <div className="mt-10 grid grid-cols-3 gap-6 pt-8 border-t border-charcoal-700">
                            {[
                                { value: '5+', label: 'Years Experience' },
                                { value: '30+', label: 'Projects Shipped' },
                                { value: '10+', label: 'Happy Clients' },
                            ].map(({ value, label }) => (
                                <div key={label} className="text-center">
                                    <div className="font-serif text-3xl font-bold text-gradient-gold mb-1">
                                        {value}
                                    </div>
                                    <div className="text-charcoal-300 text-xs tracking-wide uppercase">
                                        {label}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
