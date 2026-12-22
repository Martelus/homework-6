import { useState, type FormEvent } from "react";
import type { Book } from "./BookList";

type Props = { onAdd: (book: Book) => void };

export default function BookForm({ onAdd }: Props) {
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const trimmedTitle = title.trim();
    if (!trimmedTitle) {
      setError("Название не может быть пустым.");
      return;
    }
    setError(null);
    setSubmitting(true);
    try {
      const response = await fetch("/api/books", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title: trimmedTitle, author: author.trim() }),
      });
      if (!response.ok) {
        throw new Error(`Ошибка сервера: ${response.status}`);
      }
      const created: Book = await response.json();
      onAdd(created);
      setTitle("");
      setAuthor("");
    } catch (err) {
      setError(
        err instanceof TypeError
          ? "Сбой сети. Проверьте подключение."
          : err instanceof Error
            ? err.message
            : "Неизвестная ошибка."
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Название"
        aria-label="Название"
      />
      <input
        value={author}
        onChange={(e) => setAuthor(e.target.value)}
        placeholder="Автор"
        aria-label="Автор"
      />
      <button type="submit" disabled={submitting}>
        {submitting ? "Отправка…" : "Добавить"}
      </button>
      {error && <p role="alert" style={{ color: "crimson" }}>{error}</p>}
    </form>
  );
}
