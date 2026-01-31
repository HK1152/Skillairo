const API_URL = 'http://localhost:3000/api/projects';
const projectList = document.getElementById('project-list');
const modal = document.getElementById('projectModal');
const form = document.getElementById('projectForm');
const modalTitle = document.getElementById('modalTitle');

const projectIdInput = document.getElementById('projectId');
const titleInput = document.getElementById('pTitle');
const catInput = document.getElementById('pCategory');
const statusInput = document.getElementById('pStatus');
const descInput = document.getElementById('pDesc');

document.addEventListener('DOMContentLoaded', fetchProjects);

async function fetchProjects() {
    try {
        const res = await fetch(API_URL);
        const json = await res.json();
        renderProjects(json.data);
    } catch (err) {
        console.error('Error fetching projects:', err);
    }
}

async function saveProject(e) {
    e.preventDefault();
    
    const id = projectIdInput.value;
    const projectData = {
        title: titleInput.value,
        category: catInput.value,
        status: statusInput.value,
        description: descInput.value
    };

    try {
        if (id) {
            await fetch(`${API_URL}/${id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(projectData)
            });
        } else {
            await fetch(API_URL, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(projectData)
            });
        }
        closeModal();
        fetchProjects();
    } catch (err) {
        console.error('Error saving project:', err);
        alert('Failed to save project');
    }
}

async function deleteProject(id) {
    if (!confirm('Are you sure you want to delete this project?')) return;

    try {
        await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
        fetchProjects();
    } catch (err) {
        console.error('Error deleting:', err);
    }
}

function renderProjects(projects) {
    projectList.innerHTML = '';

    if (projects.length === 0) {
        projectList.innerHTML = `
            <div class="empty-state">
                <i class="ph ph-folder-dashed" style="font-size: 3rem; margin-bottom: 1rem;"></i>
                <h3>No projects yet</h3>
                <p>Click "New Project" to get started.</p>
            </div>
        `;
        return;
    }

    projects.forEach(p => {
        const card = document.createElement('div');
        card.className = 'card';
        
        let statusClass = 'status-pending';
        if (p.status === 'In Progress') statusClass = 'status-progress';
        if (p.status === 'Completed') statusClass = 'status-completed';

        card.innerHTML = `
            <div>
                <div class="card-header">
                    <span class="category-tag">${p.category}</span>
                    <span class="status-badge ${statusClass}">${p.status}</span>
                </div>
                <h3 class="card-title">${p.title}</h3>
                <p class="card-desc">${p.description || 'No description provided.'}</p>
            </div>
            <div class="card-actions">
                <button class="btn-icon" onclick="editProject('${p.id}', '${p.title}', '${p.category}', '${p.status}', '${p.description}')">
                    <i class="ph ph-pencil-simple"></i>
                </button>
                <button class="btn-icon btn-delete" onclick="deleteProject(${p.id})">
                    <i class="ph ph-trash"></i>
                </button>
            </div>
        `;
        projectList.appendChild(card);
    });
}

function openModal() {
    projectForm.reset();
    projectIdInput.value = '';
    modalTitle.textContent = 'Create New Project';
    modal.classList.add('active');
}

function closeModal() {
    modal.classList.remove('active');
}

window.editProject = (id, title, cat, status, desc) => {
    projectIdInput.value = id;
    titleInput.value = title;
    catInput.value = cat;
    statusInput.value = status;
    descInput.value = desc; 

    modalTitle.textContent = 'Edit Project';
    modal.classList.add('active');
};

form.addEventListener('submit', saveProject);

modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
});
