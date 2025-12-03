const jobDetails = {
    marketing: {
        title: 'Marketing & Growth Intern',
        location: 'Remote',
        type: 'Internship',
        mission: 'Help us amplify our brand voice and reach fashion enthusiasts worldwide. You\'ll be at the forefront of telling our story, analyzing market trends, and building meaningful connections with our audience.',
        impact: [
            'You will craft compelling content for social media platforms and marketing campaigns',
            'You\'ll collaborate with the creative team to develop brand strategies',
            'You\'ll own the analysis of marketing metrics and campaign performance',
            'You\'ll learn about fashion industry trends and digital marketing best practices'
        ],
        lookingFor: [
            '...is a natural storyteller with a passion for fashion',
            '...has foundational experience with social media platforms and content creation',
            '...communicates clearly and loves working in a team',
            '...is obsessed with understanding customer behavior and market trends',
            '...is currently pursuing or has completed a degree in Marketing, Communications, or related field'
        ],
        bonusPoints: [
            '...have a portfolio of content creation work to share',
            '...have experience with design tools like Canva or Adobe Creative Suite',
            '...can tell us about your favorite fashion brand and why'
        ],
        perks: [
            'Real Responsibility: You won\'t be fetching coffee. You\'ll be creating real campaigns.',
            'Direct Mentorship: Learn directly from our marketing lead and founders.',
            'A Seat at the Table: Your ideas are expected, not just welcome.',
            'Flexible hours and remote work options'
        ]
    },
    frontend: {
        title: 'Software Development Intern (Frontend)',
        location: 'Remote',
        type: 'Internship',
        mission: 'Build beautiful, intuitive user interfaces that bring innovation to life. You\'ll work on cutting-edge web applications that shape how users experience fashion technology.',
        impact: [
            'You will develop responsive web interfaces using modern frameworks',
            'You\'ll collaborate with designers to implement pixel-perfect designs',
            'You\'ll own features from concept to deployment',
            'You\'ll learn about scalable frontend architectures and best practices'
        ],
        lookingFor: [
            '...is a natural problem-solver who loves clean code',
            '...has foundational experience with HTML, CSS, JavaScript, and React',
            '...communicates clearly and loves working in a team',
            '...is obsessed with user experience and interface design',
            '...is currently pursuing or has completed a degree in Computer Science or related field'
        ],
        bonusPoints: [
            '...have a GitHub portfolio showcasing your projects',
            '...have experience with TypeScript, Next.js, or Vue.js',
            '...can tell us about your favorite web application and why'
        ],
        perks: [
            'Real Responsibility: Ship production code from day one.',
            'Direct Mentorship: Learn from experienced software engineers.',
            'A Seat at the Table: Participate in technical discussions and architecture decisions.',
            'Access to premium development tools and learning resources'
        ]
    },
    operations: {
        title: 'Business Operations Intern',
        location: 'Remote',
        type: 'Internship',
        mission: 'Be the organizational backbone that keeps our startup running smoothly. You\'ll streamline processes, support cross-functional teams, and help us scale efficiently.',
        impact: [
            'You will optimize internal processes and workflows',
            'You\'ll collaborate with all departments to ensure seamless operations',
            'You\'ll own project management and coordination tasks',
            'You\'ll learn about startup operations and business strategy'
        ],
        lookingFor: [
            '...is a natural organizer with strong attention to detail',
            '...has foundational experience with project management tools',
            '...communicates clearly and thrives in dynamic environments',
            '...is obsessed with efficiency and process improvement',
            '...is currently pursuing or has completed a degree in Business, Management, or related field'
        ],
        bonusPoints: [
            '...have experience with tools like Notion, Asana, or similar platforms',
            '...have worked in a startup environment before',
            '...can tell us about a process you improved or organized'
        ],
        perks: [
            'Real Responsibility: Take ownership of critical operational initiatives.',
            'Direct Mentorship: Work closely with our leadership team.',
            'A Seat at the Table: Influence company-wide decisions.',
            'Exposure to all aspects of running a fashion-tech startup'
        ]
    }
};

function showJobDetails(jobType) {
    const job = jobDetails[jobType];
    const modal = document.getElementById('jobModal');
    const content = document.getElementById('jobDetailsContent');

    content.innerHTML = `
        <h2 class="job-detail-title">${job.title}</h2>
        <p class="job-detail-meta">${job.location} | ${job.type}</p>

        <div class="job-detail-section">
            <h3>The Mission</h3>
            <p>${job.mission}</p>
        </div>

        <div class="job-detail-section">
            <h3>How You'll Make an Impact</h3>
            <ul>
                ${job.impact.map(item => `<li>${item}</li>`).join('')}
            </ul>
        </div>

        <div class="job-detail-section">
            <h3>We're Looking for Someone Who...</h3>
            <ul>
                ${job.lookingFor.map(item => `<li>${item}</li>`).join('')}
            </ul>
        </div>

        <div class="job-detail-section">
            <h3>Bonus Points If You...</h3>
            <ul>
                ${job.bonusPoints.map(item => `<li>${item}</li>`).join('')}
            </ul>
        </div>

        <div class="job-detail-section">
            <h3>Why You'll Love Working With Us</h3>
            <ul>
                ${job.perks.map(item => `<li>${item}</li>`).join('')}
            </ul>
        </div>

        <button class="btn-apply-now" onclick="scrollToApplication('${jobType}')">Apply Now</button>
    `;

    modal.style.display = 'block';
}

function scrollToApplication(jobType) {
    const modal = document.getElementById('jobModal');
    modal.style.display = 'none';

    const roleSelect = document.getElementById('role');
    roleSelect.value = jobType;

    document.getElementById('apply').scrollIntoView({ behavior: 'smooth' });
}

document.addEventListener('DOMContentLoaded', function() {
    const modal = document.getElementById('jobModal');
    const successModal = document.getElementById('successModal');
    const closeBtns = document.getElementsByClassName('close');

    Array.from(closeBtns).forEach(btn => {
        btn.onclick = function() {
            modal.style.display = 'none';
            successModal.style.display = 'none';
        }
    });

    window.onclick = function(event) {
        if (event.target == modal) {
            modal.style.display = 'none';
        }
        if (event.target == successModal) {
            successModal.style.display = 'none';
        }
    }

    const referredRadios = document.getElementsByName('referred');
    const referrerGroup = document.getElementById('referrerGroup');

    referredRadios.forEach(radio => {
        radio.addEventListener('change', function() {
            if (this.value === 'yes') {
                referrerGroup.style.display = 'block';
                document.getElementById('referrer').required = true;
            } else {
                referrerGroup.style.display = 'none';
                document.getElementById('referrer').required = false;
            }
        });
    });

    const applicationForm = document.getElementById('applicationForm');
    applicationForm.addEventListener('submit', async function(e) {
        e.preventDefault();

        const formData = new FormData(this);
        const data = {};

        for (let [key, value] of formData.entries()) {
            if (key === 'resume') {
                data[key] = value.name;
            } else {
                data[key] = value;
            }
        }

        try {
            const response = await fetch('/api/applications', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(data)
            });

            if (response.ok) {
                successModal.style.display = 'block';
                applicationForm.reset();
            } else {
                alert('There was an error submitting your application. Please try again.');
            }
        } catch (error) {
            console.error('Error:', error);
            alert('There was an error submitting your application. Please try again.');
        }
    });

    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });
});
