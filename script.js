const inputBox= document.getElementById('taskInput');
const taskList= document.getElementById('taskList');


function addTask() {

    if (inputBox.value=== '') {
        alert('Please enter a task');
    } else {
        let li= document.createElement('li');
        li.textContent= inputBox.value;
        taskList.appendChild(li);

    }
    inputBox.value= '';
}

inputBox.addEventListener('keydown', function(event) {
    if (event.key === 'Enter') {
        addTask();
    }
});

taskList.addEventListener('click', function(e) {
    if (e.target.tagName === 'LI') {
        e.target.classList.toggle('ticked');
    }
}, false);

function clearTasks() {
    taskList.innerHTML= '';
}

