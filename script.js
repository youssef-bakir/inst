// Sample instructors data (hardcoded for demo; in production, fetch from API)
const instructors = [
    {
        id: 1,
        name: "Alice Johnson",
        title: "Senior Front-end Dev",
        skills: ["HTML", "CSS", "React"],
        bio: "Passionate about modern web design and user experience.",
        rating: 4.8,
        photo: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face",
        fullBio: "Alice has over 10 years in front-end development, specializing in React and responsive design.",
        courses: ["React Basics", "CSS Mastery", "JS Fundamentals"],
        email: "alice@example.com",
        social: { linkedin: "#", github: "#" }
    },
    {
        id: 2,
        name: "Bob Smith",
        title: "Full-stack Engineer",
        skills: ["JS", "Vue", "Node.js"],
        bio: "Expert in Vue.js and building scalable applications.",
        rating: 4.9,
        photo: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
        fullBio: "Bob focuses on Vue.js and back-end integration for seamless apps.",
        courses: ["Vue.js Essentials", "Node.js Intro", "API Design"],
        email: "bob@example.com",
        social: { linkedin: "#", github: "#" }
    },
    // Add more as needed (kept short for brevity)
];

// DOM elements
const instructorsGrid = document.getElementById('instructorsGrid');
const searchInput = document.getElementById('searchInput');
const skillFilter = document.getElementById('skillFilter');
const sortSelect = document.getElementById('sortSelect');
const viewToggle = document.getElementById('viewToggle');
const profileModal = new bootstrap.Modal(document.getElementById('profileModal'));
const modalContent = document.getElementById('modalContent');

// Animate stats counter
function animateCounter(element, target) {
    let current = 0;
    const increment = target / 100;
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            current = target;
            clearInterval(timer);
        }
        element.textContent = Math.floor(current) + (element.textContent.includes('+') ? '+' : element.textContent.includes('K') ? 'K' : '');
    }, 30);
}

// Trigger counter animation on scroll
function checkCounters() {
    const stats = document.querySelectorAll('.stats .badge');
    stats.forEach((stat, index) => {
        const rect = stat.getBoundingClientRect();
        if (rect.top < window.innerHeight && !stat.classList.contains('animated')) {
            stat.classList.add('animated');
            const target = parseInt(stat.textContent.replace(/\D/g, ''));
            animateCounter(stat, target);
        }
    });
}
window.addEventListener('scroll', checkCounters);
window.addEventListener('load', checkCounters);

// Render instructors grid with staggered animation
function renderInstructors(filteredInstructors) {
    instructorsGrid.innerHTML = '';
    filteredInstructors.forEach((instructor, index) => {
        const card = document.createElement('div');
        card.className = 'col-lg-3 col-md-4 col-sm-6';
        card.style.setProperty('--i', index);
        card.innerHTML = `
            <div class="card instructor-card h-100">
                <div class="card-body text-center">
                    <img src="${instructor.photo}" alt="Photo of ${instructor.name}" class="instructor-photo mb-3">
                    <h5 class="card-title">${instructor.name}</h5>
                    <p class="text-muted">${instructor.title}</p>
                    <div class="mb-2">${instructor.skills.map(skill => `<span class="badge bg-secondary me-1">${skill}</span>`).join('')}</div>
                    <p class="card-text small">${instructor.bio}</p>
                    <div class="mb-2">⭐ ${instructor.rating}/5</div>
                    <button class="btn btn-primary btn-sm" onclick="openProfile(${instructor.id})">View Profile</button>
                </div>
            </div>
        `;
        instructorsGrid.appendChild(card);
    });
}

// Filter and sort instructors
function filterAndSort() {
    let filtered = instructors.filter(inst => {
        const matchesSearch = inst.name.toLowerCase().includes(searchInput.value.toLowerCase()) ||
                              inst.skills.some(skill => skill.toLowerCase().includes(searchInput.value.toLowerCase()));
        const matchesSkill = !skillFilter.value || inst.skills.includes(skillFilter.value);
        return matchesSearch && matchesSkill;
    });

    // Sort
    if (sortSelect.value === 'rating') {
        filtered.sort((a, b) => b.rating - a.rating);
    } else if (sortSelect.value === 'newest') {
        // Assuming ID as proxy for newest; in real app, use date
        filtered.sort((a, b) => b.id - a.id);
    } // 'popular' is default, no sort

    renderInstructors(filtered);
}

// Toggle view (grid/list)
viewToggle.addEventListener('click', () => {
    instructorsGrid.classList.toggle('list-view');
    viewToggle.textContent = instructorsGrid.classList.contains('list-view') ? 'List View' : 'Grid View';
});

// Open profile modal
function openProfile(id) {
    const instructor = instructors.find(inst => inst.id === id);
    modalContent.innerHTML = `
        <div class="text-center">
            <img src="${instructor.photo.replace('w=150&h=150', 'w=300&h=300')}" alt="Photo of ${instructor.name}" class="modal-photo mb-3">
            <h4>${instructor.name}</h4>
            <p class="text-muted">${instructor.title}</p>
            <p>${instructor.fullBio}</p>
            <div class="mb-3">${instructor.skills.map(skill => `<span class="badge bg-primary me-1">${skill}</span>`).join('')}</div>
            <h6>Courses Taught:</h6>
            <ul class="list-unstyled">${instructor.courses.map(course => `<li>${course}</li>`).join('')}</ul>
            <a href="mailto:${instructor.email}" class="btn btn-secondary me-2">Contact</a>
            <a href="${instructor.social.linkedin}" class="btn btn-outline-primary me-2">LinkedIn</a>
            <a href="${instructor.social.github}" class="btn btn-outline-dark">GitHub</a>
            <br><br>
            <button class="btn btn-success">Book a 1:1 Session</button>
        </div>
    `;
    profileModal.show();
}

// Event listeners for search/filter/sort
searchInput.addEventListener('input', filterAndSort);
skillFilter.addEventListener('change', filterAndSort);
sortSelect.addEventListener('change', filterAndSort);

// Initial render ببببببببببببب
renderInstructors(instructors);