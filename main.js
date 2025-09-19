// main.js
// Example: Add interactivity for announcements button

document.addEventListener('DOMContentLoaded', function() {
    const btn = document.querySelector('.announcements button');
    if (btn) {
        btn.addEventListener('click', function() {
            alert('Showing all announcements! (You can replace this with a modal or redirect)');
        });
    }

    // Example: Highlight nav on scroll
    const header = document.querySelector('.header');
    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

        // Faculty page: tab filtering, research area filter, card hover
        const facultyData = [
            {
                name: 'Prof. Anil Kumar Sharma',
                title: 'Professor',
                area: 'Theoretical Physics, Quantum Mechanics',
                email: 'anil.sharma@iitkgp.ac.in',
                photo: 'faculty1.jpg',
                type: 'professors'
            },
            {
                name: 'Prof. Priya Mehta',
                title: 'Professor',
                area: 'Condensed Matter Physics, Materials Science',
                email: 'priya.mehta@iitkgp.ac.in',
                photo: 'faculty2.jpg',
                type: 'professors'
            },
            {
                name: 'Dr. Rajesh Gupta',
                title: 'Associate Professor',
                area: 'Optics & Photonics, Laser Physics',
                email: 'rajesh.gupta@iitkgp.ac.in',
                photo: 'faculty3.jpg',
                type: 'associate'
            },
            {
                name: 'Dr. Kavitha Reddy',
                title: 'Assistant Professor',
                area: 'Nuclear Physics, Particle Physics',
                email: 'kavitha.reddy@iitkgp.ac.in',
                photo: 'faculty4.jpg',
                type: 'assistant'
            },
            {
                name: 'Prof. Suresh Chandra',
                title: 'Professor',
                area: 'High Energy Physics, Cosmology',
                email: 'suresh.chandra@iitkgp.ac.in',
                photo: 'faculty5.jpg',
                type: 'professors'
            },
            {
                name: 'Dr. Neha Singh',
                title: 'Associate Professor',
                area: 'Biophysics, Medical Physics',
                email: 'neha.singh@iitkgp.ac.in',
                photo: 'faculty6.jpg',
                type: 'associate'
            }
        ];

        function renderFacultyList(tab, filter) {
            const list = document.getElementById('faculty-list');
            if (!list) return;
            let filtered = facultyData;
            if (tab && tab !== 'all') {
                filtered = filtered.filter(f => f.type === tab);
            }
            if (filter) {
                filtered = filtered.filter(f => f.area.toLowerCase().includes(filter.toLowerCase()));
            }
            list.innerHTML = filtered.map(f => `
                <div class="faculty-card">
                    <img src="${f.photo}" alt="${f.name}" class="faculty-photo" />
                    <div class="faculty-info">
                        <h4>${f.name}</h4>
                        <div class="faculty-title">${f.title}</div>
                        <div class="faculty-area">${f.area}</div>
                        <a href="mailto:${f.email}" class="faculty-email">${f.email}</a>
                    </div>
                </div>
            `).join('');
            document.querySelectorAll('.faculty-card').forEach(card => {
                card.addEventListener('mouseenter', () => {
                    card.style.boxShadow = '0 4px 16px rgba(0,51,102,0.12)';
                });
                card.addEventListener('mouseleave', () => {
                    card.style.boxShadow = '0 2px 8px rgba(0,0,0,0.04)';
                });
            });
        }

        if (document.getElementById('faculty-list')) {
            let currentTab = 'all';
            let currentFilter = '';
            renderFacultyList(currentTab, currentFilter);
            document.querySelectorAll('.faculty-tab').forEach(tabBtn => {
                tabBtn.addEventListener('click', function() {
                    document.querySelectorAll('.faculty-tab').forEach(b => b.classList.remove('active'));
                    tabBtn.classList.add('active');
                    currentTab = tabBtn.getAttribute('data-tab');
                    renderFacultyList(currentTab, currentFilter);
                });
            });
            const filterInput = document.querySelector('.faculty-filter');
            if (filterInput) {
                filterInput.addEventListener('input', function() {
                    currentFilter = filterInput.value;
                    renderFacultyList(currentTab, currentFilter);
                });
            }
        }

        // Research page: button click and item hover
        const researchBtn = document.querySelector('.research-btn');
        if (researchBtn) {
            researchBtn.addEventListener('click', function() {
                alert('More research highlights coming soon!');
            });
        }
        document.querySelectorAll('.research-item').forEach(item => {
            item.addEventListener('mouseenter', () => {
                item.style.boxShadow = '0 4px 16px rgba(0,51,102,0.12)';
            });
            item.addEventListener('mouseleave', () => {
                item.style.boxShadow = '0 2px 8px rgba(0,0,0,0.04)';
            });
        });

    // Academics card hover effect
    document.querySelectorAll('.academics-card').forEach(card => {
        card.addEventListener('mouseenter', () => {
            card.style.boxShadow = '0 4px 16px rgba(0,51,102,0.12)';
        });
        card.addEventListener('mouseleave', () => {
            card.style.boxShadow = '0 2px 8px rgba(0,0,0,0.04)';
        });
    });

    // Academics download click alert
    document.querySelectorAll('.academics-download').forEach(link => {
        link.addEventListener('click', function(e) {
            if (link.getAttribute('href') === '#') {
                e.preventDefault();
                alert('Download coming soon!');
            }
        });
    });

    // About page smooth scroll for About link (if present)
    const aboutPageLink = document.querySelector('.nav a[href="about.html"]');
    if (aboutPageLink && window.location.pathname.endsWith('about.html')) {
        aboutPageLink.addEventListener('click', function(e) {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    // Make About nav button scroll to About section
    const aboutLink = document.getElementById('about-link');
    const aboutSection = document.getElementById('about');
    if (aboutLink && aboutSection) {
        aboutLink.addEventListener('click', function(e) {
            e.preventDefault();
            aboutSection.scrollIntoView({ behavior: 'smooth' });
        });
    }

    // Academics page interactivity
    if (document.querySelector('.academics-section')) {
        // Card hover effect
        document.querySelectorAll('.academics-card').forEach(function(card) {
            card.addEventListener('mouseenter', function() {
                card.style.boxShadow = '0 4px 16px rgba(0,51,102,0.12)';
            });
            card.addEventListener('mouseleave', function() {
                card.style.boxShadow = '';
            });
        });
        // Download button feedback
        document.querySelectorAll('.academics-download').forEach(function(btn) {
            btn.addEventListener('click', function(e) {
                e.preventDefault();
                alert('Download will start soon or open the document.');
            });
        });
    }
});
