export default function Footer() {
    const year = new Date().getFullYear();
    const appId = encodeURIComponent(typeof window !== 'undefined' ? window.location.hostname : 'portfolio');

    return (
        <footer className="bg-charcoal-950 border-t border-charcoal-800 py-8">
            <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
                <p className="text-charcoal-400 text-sm">
                    © {year} Your Name. All rights reserved.
                </p>
                <p className="text-charcoal-500 text-sm flex items-center gap-1.5">
                    Built with{' '}
                    <span className="text-gold" aria-label="love">♥</span>
                    {' '}using{' '}
                    <a
                        href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${appId}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-gold hover:text-gold-light transition-colors duration-200 font-medium"
                    >
                        caffeine.ai
                    </a>
                </p>
            </div>
        </footer>
    );
}
