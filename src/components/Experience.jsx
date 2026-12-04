import { motion } from 'framer-motion';
import { Calendar, MapPin, ExternalLink } from 'lucide-react';

const experiences = [
    {
        role: 'Jr Software Developer (Django + Flutter + Next.js)',
        company: 'Sabhyasha Retail Tech Pvt Ltd (ONDC Registered)',
        period: 'Aug 2026 – Present',
        bullets: [
            'Designed and implemented a microservices-based architecture to improve system scalability and maintainability.',
            'Integrated Petpooja APIs to support seamless restaurant management and order processing workflows.',
            'Contributed to Flutter frontend development, implementing UI components and integrating backend APIs.',
            'Architected a multi-tenant backend system with OAuth 2.0 and Role-Based Access Control (RBAC), automating yearly subscription workflows and end-to-end dining/order modules.',
        ],
        links: [
            {
                label: 'NearDelight Web App',
                href: 'https://neardelight.com/',
            },
            {
                label: 'Buyer App (Play Store)',
                href: 'https://play.google.com/store/apps/details?id=com.neardelight.buyer',
            },
            {
                label: 'Seller App (Play Store)',
                href: 'https://play.google.com/store/apps/details?id=com.sabhyasha.xora.seller',
            },
            {
                label: 'POS Web App',
                href: 'https://pos.neardelight.com/',
            },
            {
                label: 'POS App (Play Store)',
                href: 'https://play.google.com/store/apps/details?id=com.neardelight.pos',
            },
        ],
    },
    {
        role: 'Tech Lead',
        company: 'MetaMenu (Canada)',
        period: 'April 2026 – Present',
        location: 'Remote',
        bullets: [
            'Designed and developed a privacy-first mobile app with 100% local encrypted storage (no cloud).',
            'Implemented features for notes, passwords, documents, and event management.',
            'Built an on-device AI assistant for natural language interaction with user data.',
            'Integrated biometric authentication for secure access to sensitive information.',
            'Ensured compliance with app store privacy requirements (no tracking, no data collection).',
        ],
        links: [
            {
                label: 'Google Play Store:- SecondBrainAi',
                href: 'https://play.google.com/store/apps/details?id=com.nikhilai.secondbrainai',
            },
        ],
    },
    {
        role: 'Flutter Tech Intern',
        company: 'Khwaaish (India)',
        period: 'Dec 2025 – March 2026',
        location: 'Remote',
        bullets: [
            'Developed and maintained cross-platform mobile application features using Flutter and Dart, following clean architecture and reusable widget practices.',
            'Integrated RESTful APIs to handle user authentication, data retrieval, and dynamic content rendering across multiple screens.',
            'Integrated Google Maps for real-time location display, markers, and basic geolocation features to enhance user experience.',
            'Collaborated with backend developers and designers to debug issues, optimize performance, and deliver features on schedule.',
            'Architected a scalable Flutter application across 60+ screens using MVVM architecture and Riverpod, significantly optimizing app performance and state management efficiency.',
        ],
    },
];

const Experience = () => {
    return (
        <section id="experience" className="section container">
            <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                style={{ fontSize: '2rem', fontWeight: '700', marginBottom: '2rem' }}
            >
                Work <span style={{ color: 'var(--accent-color)' }}>Experience</span>
            </motion.h2>

            <div style={{
                position: 'relative',
                borderLeft: '2px solid var(--glass-border)',
                paddingLeft: '2rem',
                marginLeft: '1rem',
                display: 'flex',
                flexDirection: 'column',
                gap: '2rem'
            }}>
                {experiences.map((exp, index) => (
                    <motion.div
                        key={`${exp.company}-${exp.period}`}
                        className="glass-card"
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: index * 0.1 }}
                        style={{ position: 'relative' }}
                    >
                        {/* Timeline Dot */}
                        <div style={{
                            position: 'absolute',
                            left: '-2.6rem',
                            top: '1.5rem',
                            width: '1rem',
                            height: '1rem',
                            background: 'var(--accent-color)',
                            borderRadius: '50%',
                            boxShadow: '0 0 10px var(--accent-color)'
                        }}></div>

                        <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', marginBottom: '1rem', gap: '0.5rem' }}>
                            <div>
                                <h3 style={{ fontSize: '1.5rem', fontWeight: '600' }}>{exp.role}</h3>
                                <div style={{ fontSize: '1.1rem', color: 'var(--accent-color)', fontWeight: '500' }}>{exp.company}</div>
                            </div>
                            <div style={{ textAlign: 'right' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-secondary)', fontSize: '0.9rem', justifyContent: 'flex-end' }}>
                                    <Calendar size={16} /> {exp.period}
                                </div>
                                {exp.location && (
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-secondary)', fontSize: '0.9rem', justifyContent: 'flex-end', marginTop: '0.25rem' }}>
                                        <MapPin size={16} /> {exp.location}
                                    </div>
                                )}
                            </div>
                        </div>

                        <ul style={{ listStyle: 'disc', paddingLeft: '1.5rem', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                            {exp.bullets.map((bullet) => (
                                <li key={bullet}>{bullet}</li>
                            ))}
                            {exp.links?.length > 0 && (
                                <li style={{ listStyleType: 'none', marginLeft: '-1.5rem', marginTop: '0.5rem', display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                                    {exp.links.map((link) => (
                                        <a
                                            key={link.href}
                                            href={link.href}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="btn btn-outline"
                                            style={{ fontSize: '0.85rem', padding: '0.4rem 1rem', display: 'inline-flex' }}
                                        >
                                            {link.label} <ExternalLink size={14} />
                                        </a>
                                    ))}
                                </li>
                            )}
                        </ul>
                    </motion.div>
                ))}
            </div>
        </section>
    );
};

export default Experience;
