import './style.css'

// Данные книг
const books = [
    {
        id: 1,
        title: "Мастер и Маргарита",
        author: "Михаил Булгаков",
        year: 1966,
        genre: "Роман",
        rating: 5,
        status: "Прочитано",
        date: "2024-01-15",
        review: "Гениальное произведение о добре и зле, любви и предательстве.",
        cover: "📖",
        pages: 480
    },
    {
        id: 2,
        title: "1984",
        author: "Джордж Оруэлл",
        year: 1949,
        genre: "Антиутопия",
        rating: 5,
        status: "Прочитано",
        date: "2024-02-10",
        review: "Пугающе актуальная книга даже спустя десятилетия.",
        cover: "👁️",
        pages: 328
    },
    {
        id: 3,
        title: "Маленький принц",
        author: "Антуан де Сент-Экзюпери",
        year: 1943,
        genre: "Философская сказка",
        rating: 5,
        status: "Прочитано",
        date: "2024-01-05",
        review: "Мудрая книга для всех возрастов.",
        cover: "👑",
        pages: 96
    },
    {
        id: 4,
        title: "Война и мир",
        author: "Лев Толстой",
        year: 1869,
        genre: "Исторический роман",
        rating: 0,
        status: "В планах",
        date: "",
        review: "",
        cover: "🎖️",
        pages: 1225
    },
    {
        id: 5,
        title: "Гарри Поттер и философский камень",
        author: "Дж. К. Роулинг",
        year: 1997,
        genre: "Фэнтези",
        rating: 5,
        status: "Прочитано",
        date: "2023-12-20",
        review: "Начало великой саги. Волшебный мир, в который хочется возвращаться.",
        cover: "⚡",
        pages: 320
    },
    {
        id: 6,
        title: "Преступление и наказание",
        author: "Фёдор Достоевский",
        year: 1866,
        genre: "Роман",
        rating: 4,
        status: "Читаю сейчас",
        date: "2024-03-01",
        review: "Сложная психологическая драма.",
        cover: "⚖️",
        pages: 672
    }
];

// Статистика
function calculateStats() {
    const readBooks = books.filter(b => b.status === "Прочитано");
    const ratings = readBooks.filter(b => b.rating > 0).map(b => b.rating);
    const averageRating = ratings.length > 0 
        ? (ratings.reduce((a, b) => a + b, 0) / ratings.length).toFixed(1)
        : "0.0";
    
    return {
        total: books.length,
        read: readBooks.length,
        reading: books.filter(b => b.status === "Читаю сейчас").length,
        planned: books.filter(b => b.status === "В планах").length,
        averageRating: averageRating,
        totalPages: books.reduce((sum, book) => sum + (book.pages || 0), 0)
    };
}

// Функция для рендеринга звезд рейтинга
function renderStars(rating) {
    let stars = '';
    for (let i = 1; i <= 5; i++) {
        stars += i <= rating ? '★' : '☆';
    }
    return stars;
}

// Функция для рендеринга книги
function renderBook(book) {
    return `
        <div class="book-card" data-id="${book.id}">
            <div class="book-cover">${book.cover}</div>
            <div class="book-info">
                <h3 class="book-title">${book.title}</h3>
                <p class="book-author">${book.author} (${book.year})</p>
                <div class="book-meta">
                    <span class="book-genre">${book.genre}</span>
                    <span class="book-status ${book.status === 'Прочитано' ? 'status-read' : 
                                           book.status === 'Читаю сейчас' ? 'status-reading' : 'status-planned'}">
                        ${book.status}
                    </span>
                </div>
                ${book.rating > 0 ? `<div class="book-rating">${renderStars(book.rating)}</div>` : ''}
                ${book.review ? `<p class="book-review">${book.review}</p>` : ''}
                ${book.pages ? `<div class="book-pages">📄 ${book.pages} стр.</div>` : ''}
                <div class="book-actions">
                    <button class="btn-small edit-btn" data-id="${book.id}">✏️</button>
                    <button class="btn-small delete-btn" data-id="${book.id}">🗑️</button>
                </div>
            </div>
        </div>
    `;
}

// Основной рендеринг приложения
document.querySelector('#app').innerHTML = `
    <div class="diary-container">
        <!-- Шапка -->
        <header class="diary-header">
            <h1>📚 Мой читательский дневник</h1>
            <p class="subtitle">Отслеживание прочитанных книг и впечатлений</p>
        </header>

        <!-- Статистика -->
        <section class="stats-section">
            <div class="stats-grid">
                <div class="stat-card">
                    <div class="stat-number">${calculateStats().total}</div>
                    <div class="stat-label">Всего книг</div>
                </div>
                <div class="stat-card">
                    <div class="stat-number">${calculateStats().read}</div>
                    <div class="stat-label">Прочитано</div>
                </div>
                <div class="stat-card">
                    <div class="stat-number">${calculateStats().reading}</div>
                    <div class="stat-label">Читаю сейчас</div>
                </div>
                <div class="stat-card">
                    <div class="stat-number">${calculateStats().averageRating}</div>
                    <div class="stat-label">Средний рейтинг</div>
                </div>
            </div>
        </section>

        <!-- Управление -->
        <section class="controls-section">
            <div class="filters">
                <button class="filter-btn active" data-filter="all">Все книги</button>
                <button class="filter-btn" data-filter="read">Прочитано</button>
                <button class="filter-btn" data-filter="reading">Читаю</button>
                <button class="filter-btn" data-filter="planned">В планах</button>
            </div>
            <button class="add-book-btn" id="showFormBtn">
                + Добавить книгу
            </button>
        </section>

        <!-- Список книг -->
        <section class="books-section">
            <div class="books-grid" id="booksGrid">
                <!-- Книги загружаются через JS -->
            </div>
        </section>

        <!-- Форма добавления книги -->
        <div class="book-form-overlay" id="formOverlay">
            <div class="book-form-container">
                <h2>📖 Добавить новую книгу</h2>
                <form id="addBookForm">
                    <div class="form-group">
                        <input type="text" id="bookTitle" placeholder="Название книги" required>
                    </div>
                    <div class="form-group">
                        <input type="text" id="bookAuthor" placeholder="Автор" required>
                    </div>
                    <div class="form-row">
                        <div class="form-group">
                            <input type="number" id="bookYear" placeholder="Год" min="1000" max="2024">
                        </div>
                        <div class="form-group">
                            <input type="number" id="bookPages" placeholder="Кол-во страниц">
                        </div>
                    </div>
                    <div class="form-group">
                        <select id="bookGenre">
                            <option value="">Выберите жанр</option>
                            <option value="Роман">Роман</option>
                            <option value="Фэнтези">Фэнтези</option>
                            <option value="Детектив">Детектив</option>
                            <option value="Научная литература">Научная литература</option>
                            <option value="Биография">Биография</option>
                            <option value="Поэзия">Поэзия</option>
                        </select>
                    </div>
                    <div class="form-row">
                        <div class="form-group">
                            <select id="bookStatus">
                                <option value="В планах">В планах</option>
                                <option value="Читаю сейчас">Читаю сейчас</option>
                                <option value="Прочитано">Прочитано</option>
                            </select>
                        </div>
                        <div class="form-group">
                            <select id="bookRating">
                                <option value="0">Без оценки</option>
                                <option value="1">★ (1)</option>
                                <option value="2">★★ (2)</option>
                                <option value="3">★★★ (3)</option>
                                <option value="4">★★★★ (4)</option>
                                <option value="5">★★★★★ (5)</option>
                            </select>
                        </div>
                    </div>
                    <div class="form-group">
                        <textarea id="bookReview" placeholder="Ваш отзыв..." rows="3"></textarea>
                    </div>
                    <div class="form-actions">
                        <button type="button" class="cancel-btn" id="cancelBtn">Отмена</button>
                        <button type="submit" class="submit-btn">Добавить книгу</button>
                    </div>
                </form>
            </div>
        </div>

        <!-- Футер -->
        <footer class="diary-footer">
            <p>✨ Всего прочитано страниц: ${calculateStats().totalPages.toLocaleString()}</p>
            <p>📅 Дневник ведется с 2024 года | Создано с Vite</p>
        </footer>
    </div>
`;

// Инициализация
function initApp() {
    const booksGrid = document.getElementById('booksGrid');
    const filterBtns = document.querySelectorAll('.filter-btn');
    const showFormBtn = document.getElementById('showFormBtn');
    const formOverlay = document.getElementById('formOverlay');
    const cancelBtn = document.getElementById('cancelBtn');
    const addBookForm = document.getElementById('addBookForm');

    // Рендерим книги
    function renderBooks(filter = 'all') {
        let filteredBooks = books;
        
        if (filter === 'read') {
            filteredBooks = books.filter(b => b.status === 'Прочитано');
        } else if (filter === 'reading') {
            filteredBooks = books.filter(b => b.status === 'Читаю сейчас');
        } else if (filter === 'planned') {
            filteredBooks = books.filter(b => b.status === 'В планах');
        }
        
        booksGrid.innerHTML = filteredBooks.map(renderBook).join('');
        attachBookEvents();
    }

    // Прикрепляем события к книгам
    function attachBookEvents() {
        document.querySelectorAll('.edit-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const bookId = parseInt(e.target.dataset.id);
                alert(`Редактировать книгу #${bookId}`);
            });
        });

        document.querySelectorAll('.delete-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const bookId = parseInt(e.target.dataset.id);
                if (confirm('Удалить эту книгу из дневника?')) {
                    const index = books.findIndex(b => b.id === bookId);
                    if (index > -1) {
                        books.splice(index, 1);
                        renderBooks(document.querySelector('.filter-btn.active').dataset.filter);
                        updateStats();
                    }
                }
            });
        });
    }

    // Обновление статистики
    function updateStats() {
        const stats = calculateStats();
        document.querySelectorAll('.stat-number')[0].textContent = stats.total;
        document.querySelectorAll('.stat-number')[1].textContent = stats.read;
        document.querySelectorAll('.stat-number')[2].textContent = stats.reading;
        document.querySelectorAll('.stat-number')[3].textContent = stats.averageRating;
        document.querySelector('.diary-footer p').textContent = 
            `✨ Всего прочитано страниц: ${stats.totalPages.toLocaleString()}`;
    }

    // Фильтрация
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            renderBooks(btn.dataset.filter);
        });
    });

    // Форма добавления книги
    showFormBtn.addEventListener('click', () => {
        formOverlay.style.display = 'flex';
    });

    cancelBtn.addEventListener('click', () => {
        formOverlay.style.display = 'none';
        addBookForm.reset();
    });

    formOverlay.addEventListener('click', (e) => {
        if (e.target === formOverlay) {
            formOverlay.style.display = 'none';
            addBookForm.reset();
        }
    });

    // Добавление новой книги
    addBookForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const newBook = {
            id: books.length + 1,
            title: document.getElementById('bookTitle').value,
            author: document.getElementById('bookAuthor').value,
            year: parseInt(document.getElementById('bookYear').value) || new Date().getFullYear(),
            pages: parseInt(document.getElementById('bookPages').value) || 0,
            genre: document.getElementById('bookGenre').value || 'Не указан',
            status: document.getElementById('bookStatus').value,
            rating: parseInt(document.getElementById('bookRating').value),
            review: document.getElementById('bookReview').value,
            cover: '📕',
            date: new Date().toISOString().split('T')[0]
        };

        books.push(newBook);
        renderBooks(document.querySelector('.filter-btn.active').dataset.filter);
        updateStats();
        
        formOverlay.style.display = 'none';
        addBookForm.reset();
        
        alert(`Книга "${newBook.title}" добавлена в дневник!`);
    });

    // Инициализация
    renderBooks();
}

// Запускаем приложение когда DOM загружен
document.addEventListener('DOMContentLoaded', initApp);
//npm run dev