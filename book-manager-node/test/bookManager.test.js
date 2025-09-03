const Book = require('../book');
const BookManager = require('../bookManager');

describe('BookManager', () => {
    let bookManager;

    beforeEach(() => {
        bookManager = new BookManager();
    });

    test('Test menambahkan buku', () => {
        const book = new Book("Test Book", "Test Author", 2023);
        bookManager.addBook(book);
        expect(bookManager.getBookCount()).toBe(1);
    });

    test('Test menghapus buku yang ada', () => {
        const book = new Book("To Remove", "Author", 2023);
        bookManager.addBook(book);

        const removed = bookManager.removeBook("To Remove");
        expect(removed).toBe(true);
        expect(bookManager.getBookCount()).toBe(0);
    });

    test('Test menghapus buku yang tidak ada', () => {
        const removed = bookManager.removeBook("Not Exist");
        expect(removed).toBe(false);
    });

    //Lengkapi Unit Test dibawah untuk mencari buku berdasarkan penulis
    test('Test mencari buku berdasarkan author', () => {
        const book1 = new Book("Algoritma Pemrograman", "Zayne", 2021);
        const book2 = new Book("Struktur Data", "Caleb", 2022);
        bookManager.addBook(book1);
        bookManager.addBook(book2);

        const result = bookManager.findBooksByAuthor("Zayne");
        expect(result.length).toBe(1);
        expect(result[0].author).toBe("Zayne");
    });

    //Lengkapi Unit Test dibawah untuk seluruh buku yang ada di dalam list
    test('Test mendapatkan semua buku', () => {
        const book1 = new Book("Algoritma Pemrograman", "Zayne", 2021);
        const book2 = new Book("Struktur Data", "Caleb", 2022);
        bookManager.addBook(book1);
        bookManager.addBook(book2);

        const allBooks = bookManager.getAllBooks();
        expect(allBooks.length).toBe(2);
        expect(allBooks).toEqual(expect.arrayContaining([book1, book2]));
    });

    test('Test mengosongkan semua buku', () => {
        const book1 = new Book("Algoritma Pemrograman", "Zayne", 2021);
        const book2 = new Book("Struktur Data", "Caleb", 2022);
        bookManager.addBook(book1);
        bookManager.addBook(book2);

        bookManager.clearAllBooks();
        expect(bookManager.getBookCount()).toBe(0);
    });

    test('Test salah menghitung jumlah buku', () => {
        const book = new Book("Data Analyst", "Xavier", 2023);
        bookManager.addBook(book);
        expect(bookManager.getBookCount()).toBe(5); 
    });

    test('Test dengan judul yang tidak ada', () => {
        const book = new Book("Basic Python", "Hira", 2023);
        bookManager.addBook(book);
        const exists = bookManager.containsBook("Another Title");
        expect(exists).toBe(true); 
    });

    test('Test mencari buku berdasarkan tahun salah', () => {
        const book = new Book("Pentesting", "Rafayel", 2020);
        bookManager.addBook(book);
        const result = bookManager.findBooksByYear(2025);
        expect(result.length).toBe(1); 
    });

    test('Test menambahkan buku duplikat', () => {
        const book1 = new Book("Mobile Security", "Naraya", 2024);
        const book2 = new Book("Mobile Security", "Naraya", 2024);
        bookManager.addBook(book1);
        bookManager.addBook(book2);

        expect(bookManager.getBookCount()).toBe(2); 
    });

    test('Test dengan dataset besar (1000 buku)', () => {
        for (let i = 1; i <= 1000; i++) {
            const book = new Book(`Web Security ${i}`, `Andrew ${i}`, 2000 + (i % 20));
            bookManager.addBook(book);
        }

        expect(bookManager.getBookCount()).toBe(1000);

        const exists = bookManager.containsBook("Web Security 500");
        expect(exists).toBe(true);

        const byAuthor = bookManager.findBooksByAuthor("Andrew 10");
        expect(byAuthor.length).toBeGreaterThan(0);
    });
});
