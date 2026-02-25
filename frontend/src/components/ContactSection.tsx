import { Mail, Github, Linkedin, Twitter, ArrowUpRight } from 'lucide-react';
import { SiGithub, SiLinkedin, SiX } from 'react-icons/si';

const contactLinks = [
    {
        label: 'Email',
        value: 'hello@yourname.com',
        href: 'mailto:hello@yourname.com',
        icon: Mail,
        description: 'Drop me a line anytime',
    },
    {
        label: 'GitHub',
        value: 'github.com/yourname',
        href: 'https://github.com',
        icon: null,
        brandIcon: SiGithub,
        description: 'Check out my open source work',
    },
    {
        label: 'LinkedIn',
        value: 'linkedin.com/in/yourname',
        href: 'https://linkedin.com',
        icon: null,
        brandIcon: SiLinkedin,
        description: 'Connect with me professionally',
    },
    {
        label: 'Twitter / X',
        value: '@yourhandle',
        href: 'https://x.com',
        icon: null,
        brandIcon: SiX,
        description: 'Follow my thoughts & updates',
    },
];

export default function ContactSection() {
    return (
        <section id="contact" className="py-28 md:py-36 bg-charcoal-900">
            <div className="max-w-4xl mx-auto px-6">
                {/* Header */}
                <div className="text-center mb-16">
                    <p className="text-gold text-sm font-medium tracking-[0.2em] uppercase mb-4">
                        Get In Touch
                    </p>
                    <h2 className="font-serif text-4xl md:text-5xl font-bold text-charcoal-50 mb-4">
                        Let's Work Together
                    </h2>
                    <p className="text-charcoal-300 text-base max-w-lg mx-auto leading-relaxed">
                        Have a project in mind or just want to say hello? I'd love to hear from you. Reach out through any of the channels below.
                    </p>
                </div>

                {/* Contact cards */}
                <div className="grid sm:grid-cols-2 gap-4">
                    {contactLinks.map(({ label, value, href, icon: Icon, brandIcon: BrandIcon, description }) => (
                        <a
                            key={label}
                            href={href}
                            target={href.startsWith('mailto') ? undefined : '_blank'}
                            rel="noopener noreferrer"
                            className="group flex items-start gap-4 p-6 bg-charcoal-800 border border-charcoal-700 rounded-sm hover:border-gold/40 hover:bg-charcoal-800/80 transition-all duration-300 card-hover"
                        >
                            {/* Icon */}
                            <div className="flex-shrink-0 w-10 h-10 rounded-sm bg-gold/10 border border-gold/20 flex items-center justify-center text-gold group-hover:bg-gold/20 transition-colors duration-200">
                                {BrandIcon ? (
                                    <BrandIcon size={18} />
                                ) : Icon ? (
                                    <Icon size={18} />
                                ) : null}
                            </div>

                            {/* Text */}
                            <div className="flex-1 min-w-0">
                                <div className="flex items-center justify-between mb-0.5">
                                    <span className="text-xs font-medium text-gold tracking-widest uppercase">
                                        {label}
                                    </span>
                                    <ArrowUpRight
                                        size={14}
                                        className="text-charcoal-400 group-hover:text-gold group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-200"
                                    />
                                </div>
                                <p className="text-charcoal-50 text-sm font-medium truncate mb-1">
                                    {value}
                                </p>
                                <p className="text-charcoal-400 text-xs">
                                    {description}
                                </p>
                            </div>
                        </a>
                    ))}
                </div>

                {/* Availability badge */}
                <div className="mt-12 text-center">
                    <div className="inline-flex items-center gap-2.5 bg-charcoal-800 border border-charcoal-700 rounded-full px-5 py-2.5">
                        <span className="relative flex h-2 w-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-green-400" />
                        </span>
                        <span className="text-charcoal-200 text-sm">
                            Available for new opportunities
                        </span>
                    </div>
                </div>
            </div>
        </section>
    );
}
