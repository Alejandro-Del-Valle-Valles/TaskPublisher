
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
    const firstTask = tasksContainer.querySelector('.task-item');
    const newTask = firstTask.cloneNode(true);

    taskCounter++;

    if(taskCounter >= 11) {
        warningAlert.classList.remove('d-none');
        return;
    }

    newTask.querySelector('.task-title').textContent =
        `Tarea ${taskCounter}`;

    // Reset cloned inputs.
    newTask.querySelectorAll('[data-field]').forEach(input => {
        if (input.dataset.field === 'color') {
            input.value = '#0000';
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

form.addEventListener('submit', async event => {
    event.preventDefault();
    correctAlert.classList.add('d-none');
    errorAlert.classList.add('d-none');
    webhookErrorAlert.classList.add('d-none');

    if (!form.reportValidity()) {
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
        errorAlert.innerHTML = error.message;
    }
});
