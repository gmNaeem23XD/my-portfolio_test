import { ExternalLink } from 'lucide-react';

interface ProjectCardProps {
    thumbnail: string;
    title: string;
    description: string;
    tags: string[];
    link: string;
}

export default function ProjectCard({ thumbnail, title, description, tags, link }: ProjectCardProps) {
    return (
        <article className="group bg-charcoal-800 rounded-sm overflow-hidden border border-charcoal-700 card-hover shadow-card-dark">
            {/* Thumbnail */}
            <div className="relative overflow-hidden aspect-video">
                <img
                    src={thumbnail}
                    alt={`${title} thumbnail`}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </div>

            {/* Content */}
            <div className="p-6">
                <div className="flex flex-wrap gap-1.5 mb-3">
                    {tags.map((tag) => (
                        <span
                            key={tag}
                            className="text-xs font-medium text-gold/80 bg-gold/10 px-2 py-0.5 rounded-sm tracking-wide"
                        >
                            {tag}
                        </span>
                    ))}
                </div>

                <h3 className="font-serif text-xl font-semibold text-charcoal-50 mb-2 group-hover:text-gold transition-colors duration-200">
                    {title}
                </h3>

                <p className="text-charcoal-300 text-sm leading-relaxed mb-5">
                    {description}
                </p>

                <a
                    href={link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-medium text-gold hover:text-gold-light transition-colors duration-200 group/link"
                >
                    View Project
                    <ExternalLink
                        size={14}
                        className="group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform duration-200"
                    />
                </a>
            </div>
        </article>
    );
}
