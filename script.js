const Tasks = [];
document.querySelector('#addButton').addEventListener('click', retrieve);

function retrieve() {
    if (document.querySelector('#taskInput').value !== '') {
        const current = {
            task: document.querySelector('#taskInput').value,
            date: document.querySelector('#dateInput').value
        }
        add(current);
        document.querySelector('#taskInput').value = '';
        document.querySelector('#dateInput').value = '';
    }
}
function add(current) {
    Tasks.push(current);
    const New = document.createElement('div');
    New.className = "completeTask";
    New.innerHTML = `<p class="taskColumn">${current.task}</p> <p class="dateColumn">${current.date}</p> <button class= "deleteButton">Delete</button>`;
    document.querySelector('#taskList').prepend(New);
    console.log(Tasks);

    New.querySelector('.deleteButton').addEventListener('click', function(){
    for (let i = 0; i < Tasks.length; i++) {
        if (Tasks[i]===current){
            Tasks.splice(i,1);
            New.remove();
        }            
    }
    console.log(Tasks);    
    });
}