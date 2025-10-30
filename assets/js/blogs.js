
const blogPosts = [
   
];

// Generate Blog Posts
function generateBlogPosts() {
    const wrapper = document.getElementById('blog-slider-wrapper');

    blogPosts.forEach(post => {
        const slide = document.createElement('div');
        slide.className = 'swiper-slide';
        slide.innerHTML = `
            <div class="blog-post-box">
                <div class="blog-post-img">
                    <a class="blog-post-img-link" href="${post.url}" target="_blank">
                        <img src="${post.image}" alt="${post.title}">
                    </a>
                    <div class="blog-post-category">
                        <a href="#">
                            <span data-text="${post.category}">${post.category}</span>
                        </a>
                    </div>
                </div>
                <div class="mt-4">
                    <ul class="list-inline-dot sm-heading text-white mb-2">
                        <li>
                            <a class="link-hover" href="#">
                                <span data-text="by ${post.author}">by ${post.author}</span>
                            </a>
                        </li>
                        <li>
                            <a class="link-hover" href="#">
                                <span data-text="${post.date}">${post.date}</span>
                            </a>
                        </li>
                    </ul>
                    <h2 class="mb-0">
                        <a class="blog-caption" href="${post.url}" target="_blank">
                            <i class="bi bi-arrow-right"></i>
                            ${post.title}
                        </a>
                    </h2>
                </div>
            </div>
        `;
        wrapper.appendChild(slide);
    });
}

// Initialize Swiper
document.addEventListener('DOMContentLoaded', () => {
    generateBlogPosts();
    
    const blogSwiper = new Swiper('.blog-slider', {
        slidesPerView: 'auto',
        spaceBetween: 30,
        navigation: {
            nextEl: '.swiper-blog-next',
            prevEl: '.swiper-blog-prev',
        },
    });
});