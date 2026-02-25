import ProjectCard from './ProjectCard';

const projects = [
    {
        thumbnail: '/assets/generated/project-thumb-1.dim_800x500.png',
        title: 'E-Commerce Platform',
        description:
            'A full-stack e-commerce solution with real-time inventory management, seamless checkout flow, and a custom CMS for product management.',
        tags: ['React', 'Node.js', 'PostgreSQL'],
        link: '#',
    },
    {
        thumbnail: '/assets/generated/project-thumb-2.dim_800x500.png',
        title: 'Design System Library',
        description:
            'A comprehensive component library built with accessibility in mind, featuring 50+ components, dark mode support, and thorough documentation.',
        tags: ['TypeScript', 'Storybook', 'Figma'],
        link: '#',
    },
    {
        thumbnail: '/assets/generated/project-thumb-3.dim_800x500.png',
        title: 'Analytics Dashboard',
        description:
            'An interactive data visualization dashboard that transforms complex datasets into clear, actionable insights with real-time updates.',
        tags: ['Next.js', 'D3.js', 'GraphQL'],
        link: '#',
    },
];

export default function ProjectsSection() {
    return (
        <section id="projects" className="py-28 md:py-36 bg-charcoal-950">
            <div className="max-w-6xl mx-auto px-6">
                {/* Header */}
                <div className="text-center mb-16">
                    <p className="text-gold text-sm font-medium tracking-[0.2em] uppercase mb-4">
                        My Work
                    </p>
                    <h2 className="font-serif text-4xl md:text-5xl font-bold text-charcoal-50 mb-4">
                        Selected Projects
                    </h2>
                    <p className="text-charcoal-300 text-base max-w-xl mx-auto leading-relaxed">
                        A curated selection of projects I've built — from concept to deployment.
                    </p>
                </div>

                {/* Grid */}
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {projects.map((project) => (
                        <ProjectCard key={project.title} {...project} />
                    ))}
                </div>

                {/* CTA */}
                <div className="text-center mt-14">
                    <a
                        href="https://github.com"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 border border-charcoal-600 text-charcoal-200 font-medium px-8 py-3.5 rounded-sm text-sm tracking-widest uppercase hover:border-gold/50 hover:text-charcoal-50 transition-all duration-300"
                    >
                        See All Projects on GitHub
                    </a>
                </div>
            </div>
        </section>
    );
}
