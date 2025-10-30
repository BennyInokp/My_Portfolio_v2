const data = {
 
  experience: [
    
    {
      title: "Backend Engineer @Taaleem(Contractor)",
      year: "June 2022 - Oct 2023",
      description:
        "Led development of Next.js educational platform with PostgreSQL | Reduced manual tasks by 35% through admin panel design | Integrated analytics improving course completion by 20%",
    },
    {
      title: "Frontend Developer Intern @Skillup Africa",
      year: "Aug 2023 - Present",
      description:
        "Developed responsive web app with React/Redux | Increased user retention by 25% through A/B testing | Enhanced SEO ranking by 40%",
    },
  ],
  education: [
    
    {
      title: "Software Development",
      year: "2023",
      description:
        "SKILLUP AFRICA| Full-stack engineering, Agile, and DevOps practices",
    },
  ],
};

function displayCards(category, element) {
  const container = document.getElementById("cards-container");
  container.innerHTML = ""; // Clear existing cards

  if (!data[category]) return; // Prevent errors

  data[category].forEach((item) => {
    const card = document.createElement("div");
    card.className = "col-12 col-md-6";

    card.innerHTML = `
            <div class="fancy-box">
                <h4>${item.title}</h4>
                <h6 class="sm-heading text-white-04 mb-2">${item.year}</h6>
                <p>${item.description}</p>
            </div>
        `;

    container.appendChild(card);
  });

  // Remove "active" class from all titles
  document
    .querySelectorAll("h1.selectable")
    .forEach((title) => title.classList.remove("active"));

  // Add "active" class to the clicked title
  element.classList.add("active");
}

// Display Awards data by default when the page loads
document.addEventListener("DOMContentLoaded", () => {
  const defaultTitle = document.querySelector("h1.selectable");
  if (defaultTitle) {
    defaultTitle.classList.add("active"); // Set "Awards" as active
    displayCards("awards", defaultTitle); // Load "Awards" by default
  }
});
