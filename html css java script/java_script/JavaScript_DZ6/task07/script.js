const todoList = document.getElementById('todo-list');
const doneList = document.getElementById('done-list');
const task1 = document.getElementById('task-1');
const task2 = document.getElementById('task-2');

doneList.appendChild(task2);
task1.remove();

document.getElementById('todo-count').textContent = `Нужно сделать: ${todoList.children.length}`;
document.getElementById('done-count').textContent = `Готово: ${doneList.children.length}`;
