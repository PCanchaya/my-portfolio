document.addEventListener('DOMContentLoaded', () => {
  // Smooth scrolling for navigation links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      document.querySelector(this.getAttribute('href')).scrollIntoView({
        behavior: 'smooth'
      });
    });
  });

  // Sample project data
  const projects = [
    {
      title: 'Project One',
      description: 'A web app built with React and Tailwind CSS.',
      link: 'https://github.com/yourusername/project-one'
    },
    {
      title: 'Project Two',
      description: 'A Node.js API with MongoDB integration.',
      link: 'https://github.com/yourusername/project-two'
    },
    {
      title: 'Project Three',
      description: 'A vanilla JavaScript game.',
      link: 'https://github.com/yourusername/project-three'
    }
  ];

  // Dynamically render projects
  const projectList = document.getElementById('project-list');
  projects.forEach(project => {
    const projectCard = document.createElement('div');
    projectCard.className = 'bg-white p-6 rounded-lg shadow-lg';
    projectCard.innerHTML = `
      <h3 class="text-2xl font-bold mb-2">${project.title}</h3>
      <p class="text-gray-700 mb-4">${project.description}</p>
      <a href="${project.link}" target="_blank" class="text-blue-600 hover:underline">View Project</a>
    `;
    projectList.appendChild(projectCard);
  });
});