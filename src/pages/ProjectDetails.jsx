import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, ExternalLink } from 'lucide-react';

import mobileDemo from '../assets/mobile-demo.mp4';
import fingerprintDemo from '../assets/demo fingerprint.mp4';
import tourDemo from '../assets/tourdemo.mp4';
import hciPreview from '../assets/Portfolio.png';
import tourismPreview from '../assets/projects/tour cover.png';
import secureSwipePreview from '../assets/projects/fingerprint.png';
import neptuneGymPreview from '../assets/projects/Neptune Gym.jpg';
import campusConnectPreview from '../assets/projects/CampusConnect.jpg';
import amirulPortfolioPreview from '../assets/projects/AmirulPortfolio.png';
import galleryCafePreview from '../assets/projects/175 Cfae.png';
import selahPreview from '../assets/projects/SelahLogistics.jpg';
import tabMindPreview from '../assets/projects/TabMind.png';

const ProjectDetails = () => {
    const { id } = useParams();

    const projectsData = {
        1: {
            title: 'HCI Portfolio Website',
            description: "This portfolio itself is a testament to my frontend development skills. Designed and developed from scratch, it showcases my journey as a software developer student. The application features a modern, responsive interface built with React and Tailwind CSS, enhanced with fluid animations using Framer Motion. Key implementations include a custom intro splash screen, interactive navigation, and a cohesive glassmorphism design system that provides a premium user experience.",
            tech: ['React', 'Tailwind CSS', 'Framer Motion', 'Vite', 'Lucide React'],
            image: hciPreview,
            link: 'https://lavanyaa-selapan.netlify.app'
        },
        2: {
            title: 'Event Booking System',
            description: "A comprehensive platform designed to facilitate efficient event management and seamless booking experiences. The system caters to administrators for robust event oversight and analytics, while providing users with an intuitive interface for effortless event discovery and registration. Key features include secure login, a powerful search function, personalized settings, and a scalable backend architecture, bridging the gap between organizers and attendees.",
            tech: ['Android Studio', 'Java', 'Firebase'],
            video: mobileDemo
        },
        3: {
            title: 'TripTastic Travel Package System',
            description: "An innovative digital solution designed to revolutionize travel agency operations by automating tour package management, customer bookings, payment processing, and sales reporting. This system replaces manual processes with a centralized, user-friendly platform that improves operational efficiency, ensures secure transactions, and enhances customer satisfaction through data-driven insights.",
            tech: ['C++', 'Object-Oriented Programming', 'Data Structures'],
            image: tourismPreview,
            video: tourDemo
        },
        4: {
            title: 'SecureSwipe (Fingerprint Attendance System)',
            description: "A web-based attendance system designed to eliminate proxy attendance in educational institutions. Implementing fingerprint recognition technology, it ensures secure and authentic attendance recording. The system streamlines the process, saves time for instructors, and promotes accountability. Features include real-time feedback, automated reporting, and role-based access control for students, staff, and administrators.",
            tech: ['HTML/CSS/JS', 'Python', 'Django', 'MySQL', 'Biometric Integration'],
            image: secureSwipePreview,
            video: fingerprintDemo
        },
        5: {
            title: 'Neptune Endless Gym',
            description: "A modern web application built for fitness enthusiasts and gym members. Neptune Endless Gym features interactive exercise catalogs, workout tracking concepts, and a sleek, energetic interface designed to motivate users on their fitness journey. Developed with a focus on responsive UI/UX and seamless performance across all devices.",
            tech: ['React', 'Web Dev', 'Responsive UI/UX', 'Vercel'],
            image: neptuneGymPreview,
            link: 'https://neptune-endless-gym.vercel.app'
        },
        6: {
            title: 'CampusConnect',
            description: "A centralized digital platform designed to bridge communication and networking gaps among university students. CampusConnect enables peer-to-peer collaboration, campus event sharing, academic discussions, and resource exchange in a secure student-focused environment.",
            tech: ['Web Dev', 'Frontend Dev', 'UI/UX Design'],
            image: campusConnectPreview
        },
        7: {
            title: 'Amirul Ibrahim Portfolio',
            description: "A modern, responsive personal developer portfolio website engineered with clean UI/UX principles, smooth animations, and high-performance frontend architecture. Built to showcase projects, technical expertise, and professional journey with an engaging, user-friendly interface.",
            tech: ['React', 'Web Dev', 'Responsive UI/UX', 'Vercel', 'Frontend Architecture'],
            image: amirulPortfolioPreview,
            link: 'https://amirul-ibrahim-portfolio.vercel.app'
        },
        8: {
            title: '175 Gallery Cafe',
            description: "An artisanal cafe website and digital gallery crafted for 175 Gallery Cafe. Features an inviting digital menu, aesthetic visual presentation of culinary offerings, and a seamless responsive user interface designed to elevate the cafe's brand presence and customer engagement.",
            tech: ['HTML/CSS/JS', 'Web Dev', 'UI/UX Design', 'GitHub Pages', 'Responsive Layout'],
            image: galleryCafePreview,
            link: 'https://lavanyaa7s.github.io/175-Gallery-Cafe/'
        },
        9: {
            title: 'Selah Logistics Sdn. Bhd.',
            description: "The official corporate website for Selah Logistics Sdn. Bhd., a freight forwarding company based in Puchong, Selangor. Built as a fast, responsive multi-page site, it covers the company's air, sea and land freight, customs clearance, door-to-door and supply chain services, along with past projects, the management team, client testimonials and office locations. A freight enquiry form sends a pre-filled quote request straight to the company's WhatsApp, and every page is SEO-optimised with its own metadata, a dynamic Open Graph preview card, a sitemap and robots.txt. All company content is kept in one central file so it can be updated without touching the layout.",
            tech: ['Next.js 14', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'SEO', 'WhatsApp Integration'],
            image: selahPreview,
            link: 'https://selah-my.com'
        },
        10: {
            title: 'TabMind – Smart Tab Manager',
            description: "A Chrome extension, published on the Chrome Web Store, that turns a cluttered browser window into tidy, topic-based tab groups. TabMind analyses your open tabs and proposes smart groups such as Development, Entertainment, AI Tools and Research, which you review first: rename a group, move tabs between groups, or reject a suggestion entirely. Nothing changes until you press Apply, so you always stay in control. A compact dark-themed popup brings together tab organisation, sessions, tab search and settings, with optional AI-powered grouping available by adding your own Gemini API key.",
            tech: ['Chrome Extension (Manifest V3)', 'JavaScript', 'Chrome Tabs & Tab Groups API', 'Gemini API', 'UI/UX Design'],
            image: tabMindPreview,
            link: 'https://chromewebstore.google.com/detail/headmgimhlnffeclnongjhmpmileekjh',
            linkLabel: 'Chrome Web Store'
        }
    };

    const project = projectsData[id] || {
        title: 'Project Details',
        description: 'Project details not found.',
        tech: []
    };

    return (
        <div className="container mx-auto px-4 md:px-6 pt-8 pb-16">
            <Link
                to="/projects"
                className="inline-flex items-center text-slate-600 hover:text-black font-semibold text-sm mb-8 bg-white border border-black/5 shadow-sm px-5 py-2.5 rounded-full transition-all hover:bg-gray-50 hover:shadow"
            >
                <ArrowLeft size={16} className="mr-2" /> Back to Projects
            </Link>

            <div className="glass-panel p-6 md:p-12 bg-white">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
                    <h1 className="text-3xl md:text-5xl font-bold text-[#111111] tracking-tight">{project.title}</h1>
                    <div className="flex gap-3">
                        {project.link && (
                            <a
                                href={project.link}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="btn btn-primary flex items-center gap-2 text-sm px-6 py-3 shadow-md hover:shadow-lg"
                            >
                                <ExternalLink size={16} /> {project.linkLabel || 'Live Demo'} ↗
                            </a>
                        )}
                    </div>
                </div>

                <div className="overflow-hidden bg-gray-100 rounded-2xl flex items-center justify-center mb-12 border border-black/5 shadow-inner">
                    {project.video ? (
                        <video controls className="w-full h-auto max-h-[550px] rounded-2xl">
                            <source src={project.video} type="video/mp4" />
                            Your browser does not support the video tag.
                        </video>
                    ) : project.image ? (
                        <img
                            src={project.image}
                            alt={project.title}
                            className="w-full h-auto object-cover max-h-[550px] rounded-2xl"
                        />
                    ) : (
                        <div className="h-64 md:h-96 flex items-center justify-center w-full">
                            <span className="text-slate-400 font-medium">Project Preview / Screenshot</span>
                        </div>
                    )}
                </div>

                <div className="grid md:grid-cols-3 gap-10">
                    <div className="md:col-span-2">
                        <h3 className="text-xl font-bold mb-4 text-[#111111] flex items-center gap-2">
                            Project Overview
                        </h3>
                        <p className="text-slate-600 leading-relaxed text-base md:text-lg">
                            {project.description}
                        </p>
                    </div>
                    <div>
                        <h3 className="text-xl font-bold mb-4 text-[#111111]">Technologies Used</h3>
                        <div className="flex flex-wrap gap-2">
                            {project.tech.map(tag => (
                                <span key={tag} className="px-4 py-2 bg-gray-100 text-[#111111] rounded-full text-xs font-semibold border border-black/5 hover:bg-[#111111] hover:text-white transition-colors">
                                    {tag}
                                </span>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProjectDetails;
