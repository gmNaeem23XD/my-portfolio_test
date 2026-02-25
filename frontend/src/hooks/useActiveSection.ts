import { useState, useEffect } from 'react';

const SECTIONS = ['hero', 'about', 'projects', 'contact'];

export function useActiveSection(): string {
    const [activeSection, setActiveSection] = useState<string>('hero');

    useEffect(() => {
        const observers: IntersectionObserver[] = [];

        const sectionVisibility: Record<string, number> = {};
        SECTIONS.forEach((id) => {
            sectionVisibility[id] = 0;
        });

        const updateActive = () => {
            let maxRatio = 0;
            let mostVisible = 'hero';
            for (const id of SECTIONS) {
                if (sectionVisibility[id] > maxRatio) {
                    maxRatio = sectionVisibility[id];
                    mostVisible = id;
                }
            }
            setActiveSection(mostVisible);
        };

        SECTIONS.forEach((id) => {
            const el = document.getElementById(id);
            if (!el) return;

            const observer = new IntersectionObserver(
                (entries) => {
                    entries.forEach((entry) => {
                        sectionVisibility[id] = entry.intersectionRatio;
                        updateActive();
                    });
                },
                {
                    threshold: Array.from({ length: 21 }, (_, i) => i * 0.05),
                    rootMargin: '-60px 0px 0px 0px',
                }
            );

            observer.observe(el);
            observers.push(observer);
        });

        return () => {
            observers.forEach((obs) => obs.disconnect());
        };
    }, []);

    return activeSection;
}
