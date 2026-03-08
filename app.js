const { createElement, useEffect, useRef, useState } = React;

// Helper to replace JSX
const el = createElement;

// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger);

function App() {
    const containerRef = useRef(null);
    const [isPreorderOpen, setIsPreorderOpen] = useState(false);

    return el('div', { className: 'app-container', ref: containerRef },
        el(Navbar, { onOpenPreorder: () => setIsPreorderOpen(true) }),
        el(HeroSection, null),
        el(ExplodedViewSection, null),
        el(FeaturesSection, null),
        el(Footer, null),
        isPreorderOpen && el(PreorderModal, { onClose: () => setIsPreorderOpen(false) })
    );
}

function PreorderModal({ onClose }) {
    const [step, setStep] = useState(1);
    const modalRef = useRef(null);

    useEffect(() => {
        gsap.fromTo(modalRef.current,
            { y: 50, opacity: 0, scale: 0.95 },
            { y: 0, opacity: 1, scale: 1, duration: 0.4, ease: "power3.out" }
        );
    }, []);

    const handleNext = (e) => {
        e.preventDefault();
        setStep(2);
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setStep(3);
        setTimeout(() => onClose(), 3000);
    };

    return el('div', { className: 'modal-overlay' },
        el('div', { className: 'modal-content glass-panel', ref: modalRef },
            el('button', { className: 'modal-close', onClick: onClose }, '×'),

            step === 1 && el('form', { onSubmit: handleNext, className: 'preorder-form' },
                el('h2', { className: 'modal-title' }, 'Reserve Your Unit'),
                el('p', { className: 'modal-desc' }, 'Be the first to experience pure audio. Fill out your details below.'),
                el('div', { className: 'form-group' },
                    el('label', null, 'Full Name'),
                    el('input', { type: 'text', required: true, placeholder: 'John Doe' })
                ),
                el('div', { className: 'form-group' },
                    el('label', null, 'Email Address'),
                    el('input', { type: 'email', required: true, placeholder: 'john@example.com' })
                ),
                el('div', { className: 'form-group' },
                    el('label', null, 'Color Preference'),
                    el('select', null,
                        el('option', null, 'Matte Black'),
                        el('option', null, 'Titanium Silver')
                    )
                ),
                el('button', { type: 'submit', className: 'nav-btn w-full mt-4' }, 'Next Step')
            ),

            step === 2 && el('form', { onSubmit: handleSubmit, className: 'preorder-form' },
                el('h2', { className: 'modal-title' }, 'Shipping Details'),
                el('div', { className: 'form-group' },
                    el('label', null, 'Address'),
                    el('input', { type: 'text', required: true, placeholder: '123 Audio Lane' })
                ),
                el('div', { className: 'form-group' },
                    el('label', null, 'City & Zip Code'),
                    el('input', { type: 'text', required: true, placeholder: 'New York, 10001' })
                ),
                el('button', { type: 'submit', className: 'nav-btn w-full mt-4' }, 'Confirm Pre-Order')
            ),

            step === 3 && el('div', { className: 'preorder-success text-center' },
                el('div', { className: 'success-icon' }, '✓'),
                el('h2', { className: 'modal-title' }, 'Order Confirmed!'),
                el('p', { className: 'modal-desc' }, 'Thank you for your reservation. We will email you shipping updates soon.')
            )
        )
    );
}

function Navbar({ onOpenPreorder }) {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    return el('nav', { className: 'navbar glass' },
        el('div', { className: 'nav-logo' },
            el('span', { className: 'logo-text' }, 'JBL')
        ),
        el('div', { className: `hamburger ${isMenuOpen ? 'active' : ''}`, onClick: () => setIsMenuOpen(!isMenuOpen) },
            el('span', { className: 'bar' }),
            el('span', { className: 'bar' }),
            el('span', { className: 'bar' })
        ),
        el('div', { className: `nav-links ${isMenuOpen ? 'active' : ''}` },
            el('a', { href: '#discover', onClick: () => setIsMenuOpen(false) }, 'Discover'),
            el('a', { href: '#engineering', onClick: () => setIsMenuOpen(false) }, 'Engineering'),
            el('a', { href: '#features', onClick: () => setIsMenuOpen(false) }, 'Features'),
            el('button', { className: 'nav-btn mobile-preorder', onClick: () => { setIsMenuOpen(false); onOpenPreorder(); } }, 'Pre-Order')
        ),
        el('button', { className: 'nav-btn desktop-preorder', onClick: onOpenPreorder }, 'Pre-Order')
    );
}

function HeroSection({ onOpenPreorder }) {
    const heroRef = useRef(null);
    const textRef = useRef(null);
    const headphoneRef = useRef(null);

    useEffect(() => {
        let ctx = gsap.context(() => {
            gsap.fromTo(textRef.current.children,
                { y: 50, opacity: 0 },
                { y: 0, opacity: 1, duration: 1, stagger: 0.2, ease: "power3.out" }
            );

            gsap.fromTo(headphoneRef.current,
                { scale: 0.8, opacity: 0, y: 50 },
                { scale: 1, opacity: 1, y: 0, duration: 1.5, ease: "power4.out", delay: 0.5 }
            );

            gsap.to(headphoneRef.current, {
                y: "-=20",
                duration: 2,
                repeat: -1,
                yoyo: true,
                ease: "sine.inOut"
            });
        }, heroRef);
        return () => ctx.revert();
    }, []);

    return el('section', { className: 'hero-section', id: 'discover', ref: heroRef },
        el('div', { className: 'hero-content', ref: textRef },
            el('h2', { className: 'hero-subtitle' }, 'Meticulously Crafted'),
            el('h1', { className: 'hero-title' },
                'Experience ', el('br', null), el('span', { className: 'gradient-text' }, 'Pure Audio')
            ),
            el('p', { className: 'hero-desc block-mb' }, 'Immerse yourself in precision-engineered sound with our flagship model, designed for audiophiles and professionals.'),
            el('button', { className: 'nav-btn hero-btn mt-6', onClick: onOpenPreorder }, 'Pre-Order Now')
        ),
        el('div', { className: 'hero-visual' },
            el('div', { className: 'glow-orb' }),
            el('img', { src: 'JBL.png', alt: 'JBL Headphone Active View', className: 'hero-img', ref: headphoneRef })
        )
    );
}

function ExplodedViewSection() {
    const sectionRef = useRef(null);
    const normalImgRef = useRef(null);
    const explodedImgRef = useRef(null);
    const textRef = useRef(null);

    useEffect(() => {
        let ctx = gsap.context(() => {
            const tl = gsap.timeline({
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: "top center",
                    end: "bottom center",
                    scrub: 1,
                }
            });

            tl.to(normalImgRef.current, { opacity: 0, scale: 1.2, duration: 1 }, 0);

            tl.fromTo(explodedImgRef.current,
                { opacity: 0, scale: 0.8 },
                { opacity: 1, scale: 1.1, duration: 1 },
                0
            );

            gsap.fromTo(textRef.current,
                { y: 100, opacity: 0 },
                {
                    y: 0, opacity: 1,
                    scrollTrigger: {
                        trigger: sectionRef.current,
                        start: "top 70%",
                        end: "center center",
                        scrub: 1
                    }
                }
            );
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    return el('section', { className: 'exploded-section', id: 'engineering', ref: sectionRef },
        el('div', { className: 'exploded-visual' },
            el('img', { src: 'JBL.png', alt: 'Normal View', className: 'layer-img normal-layer', ref: normalImgRef }),
            el('img', { src: 'JBL Exploded Diagram.png', alt: 'Exploded View', className: 'layer-img exploded-layer', ref: explodedImgRef })
        ),
        el('div', { className: 'exploded-text glass-panel', ref: textRef },
            el('div', { className: 'badge' }, 'Precision'),
            el('h2', null, 'Engineering ', el('br', null), 'Inside Out'),
            el('p', null, 'Every single component is designed with obsessive attention to detail, maximizing acoustic performance while keeping the profile impossibly sleek.'),
            el('ul', { className: 'spec-list' },
                el('li', null, el('strong', null, '40mm Drivers: '), 'Custom tuned neodymium.'),
                el('li', null, el('strong', null, 'Acoustic Chamber: '), 'Zero resonance alloy.'),
                el('li', null, el('strong', null, 'Logic Board: '), 'Ultra-low latency processing.')
            )
        )
    );
}

function FeaturesSection() {
    const sectionRef = useRef(null);

    useEffect(() => {
        let ctx = gsap.context(() => {
            gsap.utils.toArray('.feature-card').forEach((card) => {
                gsap.fromTo(card,
                    { y: 100, opacity: 0 },
                    {
                        y: 0, opacity: 1,
                        scrollTrigger: {
                            trigger: card,
                            start: "top 85%",
                            toggleActions: "play none none reverse"
                        }
                    }
                );
            });
        }, sectionRef);
        return () => ctx.revert();
    }, []);

    return el('section', { className: 'features-section', id: 'features', ref: sectionRef },
        el('h2', { className: 'section-title text-center mb-16' }, 'Uncompromising Quality'),
        el('div', { className: 'features-grid' },
            el('div', { className: 'feature-card' },
                el('div', { className: 'feature-img-container' },
                    el('img', { src: 'Earcup Detail View.png', alt: 'Earcup Detail', className: 'feature-img' })
                ),
                el('div', { className: 'feature-info' },
                    el('h3', null, 'Ergonomic Earcup Design'),
                    el('p', null, 'Sculpted to match the natural geometry of the ear, providing perfect clamping force without fatigue.')
                )
            ),
            el('div', { className: 'feature-card reverse' },
                el('div', { className: 'feature-img-container' },
                    el('img', { src: 'Earpad Material Close-up.png', alt: 'Earpad Detail', className: 'feature-img' })
                ),
                el('div', { className: 'feature-info' },
                    el('h3', null, 'Memory Foam Comfort'),
                    el('p', null, 'Wrapped in premium protein leather, the high-density memory foam creates an optimal acoustic seal while feeling incredibly soft.')
                )
            )
        )
    );
}

function Footer() {
    return el('footer', { className: 'footer glass' },
        el('div', { className: 'footer-content' },
            el('div', { className: 'footer-brand' },
                el('h2', null, 'JBL'),
                el('p', null, 'Elevating sound to an art form.')
            ),
            el('div', { className: 'footer-links' },
                el('div', null,
                    el('h4', null, 'Products'),
                    el('a', { href: '#' }, 'Over-Ear'),
                    el('a', { href: '#' }, 'In-Ear'),
                    el('a', { href: '#' }, 'Accessories')
                ),
                el('div', null,
                    el('h4', null, 'Support'),
                    el('a', { href: '#' }, 'Contact Us'),
                    el('a', { href: '#' }, 'Warranty'),
                    el('a', { href: '#' }, 'Manuals')
                )
            )
        ),
        el('div', { className: 'footer-bottom' },
            el('p', null, '\u00A9 2026 JBL Audio. All rights reserved.')
        )
    );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(el(App, null));
