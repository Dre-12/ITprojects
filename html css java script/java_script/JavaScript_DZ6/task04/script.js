const profile = {
    name: 'Профиль ученика',
    url: '#details',
    description: 'Перейти к подробной информации'
};

const link = document.getElementById('profile-link');
const report = document.getElementById('report');

link.textContent = profile.name;
link.href = profile.url;
link.title = profile.description;

const hrefValue = link.getAttribute('href');
const hasTitleBefore = link.hasAttribute('title');

link.removeAttribute('title');

const hasTitleAfter = link.hasAttribute('title');

report.textContent = `href: ${hrefValue}, title до удаления: ${hasTitleBefore}, title после удаления: ${hasTitleAfter}`;
