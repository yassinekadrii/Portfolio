// --- Theme Toggle ---
const themeToggle = document.getElementById('themeToggle');
const body = document.body;

// Check for saved theme
if(localStorage.getItem('theme') === 'dark'){
    body.classList.add('dark-theme');
    themeToggle.textContent = '☀️';
}

themeToggle.addEventListener('click', () => {
    body.classList.toggle('dark-theme');
    if(body.classList.contains('dark-theme')){
        localStorage.setItem('theme', 'dark');
        themeToggle.textContent = '☀️';
    } else {
        localStorage.setItem('theme', 'light');
        themeToggle.textContent = '🌙';
    }
});

// --- Mobile Menu Toggle ---
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    // Change icon based on state
    const icon = hamburger.querySelector('i');
    if(navLinks.classList.contains('active')){
        icon.classList.remove('fa-bars');
        icon.classList.add('fa-times');
    } else {
        icon.classList.remove('fa-times');
        icon.classList.add('fa-bars');
    }
});

// Close menu when a link is clicked
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        hamburger.querySelector('i').classList.remove('fa-times');
        hamburger.querySelector('i').classList.add('fa-bars');
    });
});

// --- Scroll Progress ---
window.addEventListener('scroll', () => {
    const scrollTop = window.scrollY;
    const docHeight = document.body.offsetHeight - window.innerHeight;
    const scrollPercent = (scrollTop / docHeight) * 100;
    document.getElementById('scrollProgress').style.width = scrollPercent + '%';
});

// --- Certifications Logic ---
const certifications = [
    { name: "Intro to Cybersecurity - Cisco", link: "features/certification/intro-to-cybersecurity.pdf" },
    { name: " Ethical Hacker - Cisco", link: "features/certification/EthicalHackerUpdate20251229-32-n11qh7.pdf" },
    { name: "Junior Cybersecurity Analyst", link: "features/certification/JuniorCybersecurityAnalystUpdate20251229-35-pahzyi.pdf" },
    { name: "Networking Devices (CCNA 1)", link: "features/certification/CCNAITNUpdated20251229-31-5o9ix8.pdf" },
    { name: "Networking Basics", link: "features/certification/NetworkingDevicesandBasicConfigUpdate20251229-32-v7kzrq.pdf" },
    { name: "Python Programming - Udemy", link: "https://www.udemy.com/certificate/UC-7fc19e62-f085-4715-aa36-a5f299869a3e/" },
    // { name: "MERN Stack Development", link: "features/certification/" },
    
];

const certContainer = document.getElementById("cert-container");

certifications.forEach(cert => {
    const card = document.createElement("a");
    card.className = "cert-card";
    card.href = cert.link;
    card.target = "_blank";
    card.textContent = cert.name;
    certContainer.appendChild(card);
});

// --- Service Modal Logic ---
const modal = document.getElementById('serviceModal');
const modalTitle = document.getElementById('modalTitle');
const modalDesc = document.getElementById('modalDescription');
const modalFeat = document.getElementById('modalFeatures');
const modalIcon = document.getElementById('modalIcon');
const closeModalBtn = document.querySelector('.close-modal');

// Data for Freelance Services
const servicesData = {
    fullstack: {
        title: "Full-Stack Development",
        icon: '<i class="fas fa-layer-group"></i>',
        desc: "End-to-end web applications focused on scalability, performance, and user experience.",
        features: [
            "Custom web apps (React/Vue + Node/Flask)",
            "Database Design (SQL & NoSQL)",
            "API Development & Integration",
            "Deployment & Hosting"
        ]
    },
    automation: {
        title: "Automation & Web Scraping",
        icon: '<i class="fas fa-robot"></i>',
        desc: "Save time by automating repetitive tasks and extracting valuable data from the web.",
        features: [
            "Python Scripts (Selenium, BeautifulSoup)",
            "Data Extraction & formatting (CSV, Excel, JSON)",
            "Automated Form Submission & Testing",
            "Workflow Automation"
        ]
    },
    network: {
        title: "Network Configuration",
        icon: '<i class="fas fa-network-wired"></i>',
        desc: "Professional network design and configuration for businesses and academic projects.",
        features: [
            "Cisco Packet Tracer Simulations",
            "Switch & Router Configuration (VLANs, OSPF, ACLs)",
            "Network Troubleshooting",
            "IP Addressing & Subnetting"
        ]
    },
    pentesting: {
        title: "Penetration Testing",
        icon: '<i class="fas fa-user-shield"></i>',
        desc: "Identify vulnerabilities in your systems before hackers do with comprehensive security audits.",
        features: [
            "Web Application Security Assessment",
            "Vulnerability Scanning",
            "Network Security Audits",
            "Security Reporting & Recommendations"
        ]
    }
};

function openModal(serviceType) {
    const data = servicesData[serviceType];
    if(!data) return;

    modalTitle.textContent = data.title;
    modalDesc.textContent = data.desc;
    modalIcon.innerHTML = data.icon;
    
    // Clear previous list
    modalFeat.innerHTML = '';
    
    // Add new list items
    data.features.forEach(feat => {
        const li = document.createElement('li');
        li.textContent = feat;
        modalFeat.appendChild(li);
    });

    modal.style.display = 'flex';
}

function closeModal() {
    modal.style.display = 'none';
}

// Close when clicking X
closeModalBtn.addEventListener('click', closeModal);

// Close when clicking outside content
window.addEventListener('click', (e) => {
    if (e.target === modal) {
        closeModal();
    }
});