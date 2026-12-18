const notices = document.querySelectorAll('.notice');
let importantCount = 0;

notices.forEach((notice) => {
    notice.classList.add('notice-ready');

    if (notice.classList.contains('important')) {
        notice.classList.add('highlighted');
        importantCount++;
    }
});

document.getElementById('notice-count').textContent = `Всего объявлений: ${notices.length}`;
document.getElementById('important-count').textContent = `Важных объявлений: ${importantCount}`;
