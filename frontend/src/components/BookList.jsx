export default function BookList({ books }) {
  if (books.length === 0) {
    return <p className="empty">No books yet.</p>;
  }

  return (
    <ul className="books">
      {books.map((book) => (
        <li key={book.id} className="card">
          <strong>{book.title}</strong>
          <p>{book.author}</p>
          <small>
            RM {book.price} · {book.discountPercent}% off · sold by{' '}
            {book.seller}
          </small>
        </li>
      ))}
    </ul>
  );
}
