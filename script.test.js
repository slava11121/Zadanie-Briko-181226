const { Book, EBook } = require('./script');

describe('Класс Book', () => {
  test('создаёт книгу с названием и автором', () => {
    const book = new Book('Мастер и Маргарита', 'Михаил Булгаков');
    expect(book.title).toBe('Мастер и Маргарита');
    expect(book.author).toBe('Михаил Булгаков');
  });

  test('getInfo() возвращает информацию о книге', () => {
    const book = new Book('1984', 'Джордж Оруэлл');
    expect(book.getInfo()).toBe('"1984" — Джордж Оруэлл');
  });

  test('changeTitle() изменяет название книги', () => {
    const book = new Book('Старое название', 'Автор');
    book.changeTitle('Новое название');
    expect(book.title).toBe('Новое название');
    expect(book.getInfo()).toBe('"Новое название" — Автор');
  });
});

describe('Класс EBook', () => {
  test('наследуется от Book и сохраняет формат файла', () => {
    const ebook = new EBook('Чистый код', 'Роберт Мартин', 'pdf');
    expect(ebook).toBeInstanceOf(Book);
    expect(ebook).toBeInstanceOf(EBook);
    expect(ebook.title).toBe('Чистый код');
    expect(ebook.author).toBe('Роберт Мартин');
    expect(ebook.format).toBe('pdf');
  });

  test('getFileName() возвращает название книги с форматом файла', () => {
    const ebook = new EBook('JavaScript', 'Дэвид Флэнаган', 'epub');
    expect(ebook.getFileName()).toBe('JavaScript.epub');
  });

  test('наследует методы getInfo() и changeTitle() от Book', () => {
    const ebook = new EBook('Старое название', 'Автор', 'fb2');
    ebook.changeTitle('Обновлённое название');
    expect(ebook.getInfo()).toBe('"Обновлённое название" — Автор');
    expect(ebook.getFileName()).toBe('Обновлённое название.fb2');
  });
});
