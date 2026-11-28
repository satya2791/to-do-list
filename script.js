const enter = document.querySelector('.enter');
const add = document.querySelector('.add');
const tasks = document.querySelector('.tasks');

// Add new task
add.addEventListener('click', () => {

    const taskText = enter.value.trim();

    // Don't add an empty task
    if (taskText === "") {
        return;
    }

    // Create task container
    const task = document.createElement('div');
    task.classList.add('task');

    // Create label
    const label = document.createElement('label');

    // Create checkbox
    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';

    // Add checkbox and task text to label
    label.appendChild(checkbox);
    label.append(taskText);

    // Create delete button
    const deleteButton = document.createElement('button');
    deleteButton.type = 'button';
    deleteButton.textContent = 'Delete';
    deleteButton.classList.add('delete');

    // Delete this particular task
    deleteButton.addEventListener('click', () => {
        task.remove();
    });

    // Add label and delete button to task
    task.appendChild(label);
    task.appendChild(deleteButton);

    // Add task to tasks container
    tasks.appendChild(task);

    // Clear input
    enter.value = "";

    //task completed
    let removeTimer;
    checkbox.addEventListener('click', () => {

    if (checkbox.checked) {
        task.classList.add('completed');
        removeTimer = setTimeout(() => {
            task.remove();
        }, 500);
    } else {
        task.classList.remove('completed');
        clearTimeout(removeTimer);
    }

});
});