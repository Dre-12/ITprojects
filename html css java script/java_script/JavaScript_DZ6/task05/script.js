const progress = {
    completed: 3,
    total: 12
};

function updateProgress(progress) {
    const progressBar = document.getElementById('progress-bar');
    const description = document.getElementById('progress-description');

    if (progress.completed < 0 || progress.total <= 0 || progress.completed > progress.total) {
        description.textContent = 'Ошибка: некорректные данные прогресса';
        progressBar.style.width = '0%';
        progressBar.classList.remove('completed');
        return;
    }

    const percent = Math.round((progress.completed / progress.total) * 100);
    progressBar.style.width = `${percent}%`;
    description.textContent = `Выполнено ${progress.completed} из ${progress.total} (${percent}%)`;

    if (percent === 100) {
        progressBar.classList.add('completed');
    } else {
        progressBar.classList.remove('completed');
    }
}

updateProgress(progress);
