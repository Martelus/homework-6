import { useEffect, useMemo, useState } from "react";
import BookForm from "./BookForm";
import BookList, { type Book } from "./BookList";

export default function App() {
  const [books, setBooks] = useState<Book[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [query, setQuery] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    async function load() {
      try {
        const response = await fetch("/api/books", { signal: controller.signal });
        if (!response.ok) {
          throw new Error(`Ошибка сервера: ${response.status}`);
        }
        const data: Book[] = await response.json();
        setBooks(data);
      } catch (err) {
        if (err instanceof DOMException && err.name === "AbortError") return;
        setError(
          err instanceof TypeError
            ? "Сбой сети. Не удалось загрузить список."
            : err instanceof Error
              ? err.message
              : "Неизвестная ошибка."
        );
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }

    load();
    return () => controller.abort();
  }, []);

  function handleAdd(book: Book) {
    setBooks((prev) => [...prev, book]);
  }

  const filteredBooks = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return books;
    return books.filter(
      (b) =>
        b.title.toLowerCase().includes(q) ||
        b.author.toLowerCase().includes(q)
    );
  }, [books, query]);

  const noMatches = books.length > 0 && filteredBooks.length === 0;

  return (
    <main>
      <h1>Хочу прочитать</h1>
      <BookForm onAdd={handleAdd} />
      {loading && <p>Загрузка…</p>}
      {error && <p role="alert" style={{ color: "crimson" }}>{error}</p>}
      {!loading && !error && (
        <>
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Поиск"
            aria-label="Поиск"
          />
          {noMatches ? (
            <p>Ничего не найдено</p>
          ) : (
            <BookList books={filteredBooks} />
          )}
        </>
      )}
    </main>
  );
}
