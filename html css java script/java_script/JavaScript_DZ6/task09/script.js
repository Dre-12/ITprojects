const books = [
    { title: 'Грокаем алгоритмы', author: 'Адитья Бхаргава', year: 2018, available: true },
    { title: 'Совершенный код', author: 'Стив Макконнелл', year: 2024, available: false },
    { title: 'Чистая архитектура', author: 'Роберт Мартин', year: 2022, available: true },
    { title: 'Паттерны проектирования', author: 'Эрих Гамма', year: 2021, available: false }
];

function createBookCard(book) {
    const article = document.createElement('article');
    article.classList.add('book');

    if (!book.available) {
        article.classList.add('unavailable');
    }

    const title = document.createElement('h2');
    title.textContent = book.title;

    const author = document.createElement('p');
    author.textContent = `Автор: ${book.author}`;

    const year = document.createElement('p');
    year.textContent = `Год: ${book.year}`;

    const status = document.createElement('p');
    status.classList.add('book-status');
    status.textContent = book.available ? 'Доступна' : 'Нет в наличии';

    article.append(title, author, year, status);

    return article;
}

function renderBooks(items) {
    const bookList = document.getElementById('book-list');
    const bookCount = document.getElementById('book-count');
    const emptyMessage = document.getElementById('empty-message');

    bookList.innerHTML = '';

    items.forEach((book) => {
        const card = createBookCard(book);
        bookList.appendChild(card);
    });

    bookCount.textContent = `Показано книг: ${items.length}`;

    if (items.length === 0) {
        emptyMessage.classList.remove('hidden');
    } else {
        emptyMessage.classList.add('hidden');
    }
}

function selectBooks(items, minYear) {
    return items.filter((book) => book.available && book.year >= minYear);
}

const minYear = 2020;
const filteredBooks = selectBooks(books, minYear);

document.getElementById('source-count').textContent = `Исходное количество книг: ${books.length}`;
document.getElementById('filter-description').textContent = `Условие отбора: доступные книги, год издания не меньше ${minYear}`;

renderBooks(filteredBooks);
