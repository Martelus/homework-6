export type Book = { id: number; title: string; author: string };

type Props = { books: Book[] };

export default function BookList({ books }: Props) {
  if (books.length === 0) {
    return <p>Список пуст. Добавьте первую книгу.</p>;
  }
  return (
    <ul>
      {books.map((b) => (
        <li key={b.id}>
          <strong>{b.title}</strong> — {b.author}
        </li>
      ))}
    </ul>
  );
}
