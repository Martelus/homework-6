import { useEffect, useState } from "react";
import BookForm from "./BookForm";
import BookList, { type Book } from "./BookList";

export default function App() {
  const [books, setBooks] = useState<Book[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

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

  return (
    <main>
      <h1>Хочу прочитать</h1>
      <BookForm onAdd={handleAdd} />
      {loading && <p>Загрузка…</p>}
      {error && <p role="alert" style={{ color: "crimson" }}>{error}</p>}
      {!loading && !error && <BookList books={books} />}
    </main>
  );
}
