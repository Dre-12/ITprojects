const books = [
    { title: 'Мастер и Маргарита', author: 'Михаил Булгаков', year: 1967, available: true },
    { title: '1984', author: 'Джордж Оруэлл', year: 1949, available: false },
    { title: 'Преступление и наказание', author: 'Фёдор Достоевский', year: 1866, available: true },
    { title: 'Три товарища', author: 'Эрих Мария Ремарк', year: 1936, available: false }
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

    bookCount.textContent = `Всего книг: ${items.length}`;

    if (items.length === 0) {
        emptyMessage.classList.remove('hidden');
    } else {
        emptyMessage.classList.add('hidden');
    }
}

renderBooks(books);
