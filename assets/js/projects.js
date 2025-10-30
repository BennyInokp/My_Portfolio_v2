
// Portfolio Data - Single source of truth
const portfolioItems = [
    {
        title: "Talckatoo – Social Communication Platform",
        image: "assets/images/talckatoo.png",
        url: "https://talckatoo.me/",
        categories: ["Communication", "Translation", "Social"],
        alt: "Communication platform"
    },
    {
        title: "Buka Stores – Online Food Ordering App",
        image: "assets/images/foods.png",
        url: "https://github.com/BennyInokp/Buka-stores",
        categories:  ["Food Delivery", "Restaurant App", "E-commerce"],
        alt: "Online food ordering app"
    },
    {     title: "Taaleem – Online Learning Platform",
        image: "assets/images/taaleem.png",
        url: "https://www.taaleem.ma/",
        categories: ["EdTech", "eLearning"],
        alt: "Educational platform"
    },

];

// Generate portfolio items
function generatePortfolioItems() {
    const wrapper = document.getElementById('portfolio-slider-wrapper');

    portfolioItems.forEach(item => {
        const categoriesHTML = item.categories.map(category => `
            <li>
                <a class="link-hover" href="#">
                    <span data-text="${category}">${category}</span>
                </a>
            </li>
        `).join('');

        const slide = document.createElement('div');
        slide.className = 'swiper-slide';
        slide.innerHTML = `
            <div class="portfolio-box">
                <div class="portfolio-img">
                    <a href="${item.url}" target="_blank">
                        <img src="${item.image}" alt="${item.alt}">
                    </a>
                </div>
                <div class="pt-4">
                    <ul class="list-inline-dot sm-heading text-white mb-2">
                        ${categoriesHTML}
                    </ul>
                    <h2>
                        <a class="portfolio-caption" href="${item.url}" target="_blank">
                            <i class="bi bi-arrow-right"></i>
                            ${item.title}
                        </a>
                    </h2>
                </div>
            </div>
        `;
        wrapper.appendChild(slide);
    });
}

// Initialize Swiper after content load
document.addEventListener('DOMContentLoaded', () => {
    generatePortfolioItems();
    
    const portfolioSwiper = new Swiper('.portfolio-slider', {
        slidesPerView: 'auto',
        spaceBetween: 30,
        navigation: {
            nextEl: '.swiper-portfolio-next',
            prevEl: '.swiper-portfolio-prev',
        },
    });
});
