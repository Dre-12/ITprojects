const lessons = [
    'Математика',
    'Информатика',
    'Физика',
    'Литература',
    'Английский язык'
];

function renderLessons(items) {
    const lessonList = document.getElementById('lesson-list');
    const lessonCount = document.getElementById('lesson-count');

    lessonList.innerHTML = '';

    items.forEach((item) => {
        const li = document.createElement('li');
        li.textContent = item;
        lessonList.appendChild(li);
    });

    lessonCount.textContent = `Количество уроков: ${items.length}`;
}

renderLessons(lessons);
renderLessons(lessons);
