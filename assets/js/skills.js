// Tech Stack Data - Single source of truth
const techStack = [
    // Frontend
  'JavaScript', 'TypeScript', 'React.js', 'Next.js', 'Tailwind CSS', 'HTML', 'CSS',
  
    // Backend & Frameworks
    'Node.js', 'Express.js',      
    
    // Databases
    'PostgreSQL', 'MongoDB',  
    
    // Tools & Version Control
  'Git', 'GitHub'
];

// Generate slider items
function generateTechStack() {
    const sliderWrapper = document.getElementById('tech-stack-slider');
    
    techStack.forEach(tech => {
        const slide = document.createElement('div');
        slide.className = 'swiper-slide';
        slide.innerHTML = `
            <div class="client-box">
                <h4>${tech}</h4>
            </div>
        `;
        sliderWrapper.appendChild(slide);
    });
}

// Initialize after DOM load
document.addEventListener('DOMContentLoaded', () => {
    generateTechStack();
    
    // Initialize Swiper (keep your existing config)
    new Swiper('.clients-slider', {
        slidesPerView: 'auto',
        spaceBetween: 20,
        loop: true,
        autoplay: {
            delay: 2500,
            disableOnInteraction: false,
        },
    });
});
