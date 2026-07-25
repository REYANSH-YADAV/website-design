document.getElementById('year').textContent = new Date().getFullYear();

async function loadProjects() {
  const container = document.getElementById('projectsGrid');
  if (!container) return;

  try {
    const response = await fetch('/api/projects');
    const projects = await response.json();

    container.innerHTML = projects
      .map(
        (project) => `
          <article class="card">
            <strong>${project.title}</strong>
            <p>${project.description}</p>
            <p><strong>Stack:</strong> ${project.stack}</p>
          </article>
        `
      )
      .join('');
  } catch (error) {
    container.innerHTML = '<p>Unable to load projects right now.</p>';
  }
}

const form = document.getElementById('contactForm');
const formStatus = document.getElementById('formStatus');

if (form) {
  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    const formData = new FormData(form);
    const payload = Object.fromEntries(formData.entries());

    formStatus.textContent = 'Sending...';

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const result = await response.json();
      formStatus.textContent = result.message || 'Message received.';

      if (response.ok) {
        form.reset();
      }
    } catch (error) {
      formStatus.textContent = 'Unable to send the message right now.';
    }
  });
}

loadProjects();


document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener('click', () => {
    const target = document.querySelector(link.getAttribute('href'));
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});
