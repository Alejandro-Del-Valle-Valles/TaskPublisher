
const tasksContainer = document.getElementById('tasks');
const addTaskButton = document.getElementById('add-task');
const form = document.getElementById('tasks-form');
const errorAlert = document.getElementById('error-alert');
const warningAlert = document.getElementById('warning-alert');
const webhookErrorAlert = document.getElementById('webhook-alert');
const correctAlert = document.getElementById('correct-alert');

let taskCounter = 1;

//Intilialice popovers (Bootstrap)
const popoverTriggerList = document.querySelectorAll('[data-bs-toggle="popover"]');
const popoverList = [...popoverTriggerList].map(popoverTriggerEl => new bootstrap.Popover(popoverTriggerEl));

// Add a new assignment form.
addTaskButton.addEventListener('click', () => {
    const taskItems = tasksContainer.querySelectorAll('.task-item');

    if (taskItems.length >= 10) {
        warningAlert.classList.remove('d-none');
        return;
    }

    warningAlert.classList.add('d-none');

    const firstTask = tasksContainer.querySelector('.task-item');
    const newTask = firstTask.cloneNode(true);

    taskCounter = taskItems.length + 1;

    newTask.querySelector('.task-title').textContent =
        `Tarea ${taskCounter}`;

    // Reset cloned inputs.
    newTask.querySelectorAll('[data-field]').forEach(input => {
        input.classList.remove('is-valid', 'is-invalid');

        if (input.dataset.field === 'color') {
            input.value = '#6cd667';
        } else {
            input.value = '';
        }
    });

    tasksContainer.appendChild(newTask);
});

// Remove an assignment form.
tasksContainer.addEventListener('click', event => {
    if (!event.target.classList.contains('remove-task')) {
        return;
    }

    const taskItems = tasksContainer.querySelectorAll('.task-item');

    if (taskItems.length <= 1) {
        alert('Debe existir al menos una tarea.');
        return;
    }

    event.target.closest('.task-item').remove();

    // Update task numbering.
    tasksContainer.querySelectorAll('.task-item').forEach((task, index) => {
        task.querySelector('.task-title').textContent =
            `Tarea ${index + 1}`;
    });

    taskCounter = tasksContainer.querySelectorAll('.task-item').length;
});

form.addEventListener('submit', async event => {
    event.preventDefault();
    correctAlert.classList.add('d-none');
    errorAlert.classList.add('d-none');
    webhookErrorAlert.classList.add('d-none');

    const taskItems = tasksContainer.querySelectorAll('.task-item');

    let isValid = true;

    taskItems.forEach(task => {
        if (!validateTask(task)) {
            isValid = false;
        }
    });

    const webhookInput = document.getElementById('webhook-url');

    if (!webhookInput.checkValidity()) {
        webhookInput.classList.add('is-invalid');
        webhookInput.classList.remove('is-valid');
        isValid = false;
    } else {
        webhookInput.classList.add('is-valid');
        webhookInput.classList.remove('is-invalid');
    }

    if (!isValid) {
        return;
    }

    const webhookUrl = document.getElementById('webhook-url').value;
    if(!validateWebhookUrl(webhookUrl)) {
        webhookErrorAlert.classList.remove('d-none');
        return;
    }

    const request = {
        webhookUrl:webhookUrl,
        assignments: getAssignments()
    };

    try {
        const response = await fetch('/api/assignments', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(request)
        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.message ?? 'Publication failed.');
        }

        correctAlert.classList.remove('d-none');

    } catch (error) {
        errorAlert.classList.remove('d-none');
        errorAlert.innerHTML = 'Ha ocurrido un error al enviar las tareas.';
    }
});

// Validate task fields while editing.
tasksContainer.addEventListener('input', event => {
    if (event.target.matches('[required]')) {
        validateField(event.target);
    }
});

function getAssignments() {
    const taskItems = tasksContainer.querySelectorAll('.task-item');

    return Array.from(taskItems).map(task => {
        const getValue = field =>
            task.querySelector(`[data-field='${field}']`).value;

        return {
            title: getValue('title'),
            description: getValue('description'),
            subject: getValue('subject'),
            dueDate: getValue('dueDate'),
            url: getValue('url'),
            color: getValue('color').replace('#', '').toUpperCase()
        };
    });
}

function validateWebhookUrl(url) {
    return url.includes('https://discord.com/api/webhooks/');
}

/**
 * Validates a single input field.
 * @param {HTMLInputElement} input
 * @returns {boolean}
 */
function validateField(input) {
    const isValid = input.checkValidity();

    input.classList.toggle('is-valid', isValid);
    input.classList.toggle('is-invalid', !isValid);

    return isValid;
}

/**
 * Validates all required fields in a task.
 * @param {HTMLElement} task
 * @returns {boolean}
 */
function validateTask(task) {
    const requiredFields = task.querySelectorAll('[required]');

    let isValid = true;

    requiredFields.forEach(input => {
        if (!validateField(input)) {
            isValid = false;
        }
    });

    return isValid;
}