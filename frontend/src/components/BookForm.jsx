import { useState } from 'react';
import { postBook } from '../api.jsx';

export default function BookForm({ token, onPosted }) {
  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');
  const [price, setPrice] = useState(20);
  const [discountPercent, setDiscountPercent] = useState(10);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  async function handleSubmit(e) {
    e.preventDefault();
    try {
      setError('');
      setMessage('');
      await postBook(token, { title, author, price, discountPercent });
      setTitle('');
      setAuthor('');
      setMessage('Book listed!');
      onPosted();
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <h2>List a book</h2>
      <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Title"
      />
      <input
        value={author}
        onChange={(e) => setAuthor(e.target.value)}
        placeholder="Author"
      />
      <label>
        Price (RM)
        <input
          type="number"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
        />
      </label>
      <label>
        Discount (%)
        <input
          type="number"
          value={discountPercent}
          onChange={(e) => setDiscountPercent(e.target.value)}
        />
      </label>
      <button type="submit">List book</button>
      {message && <p className="ok">{message}</p>}
      {error && <p className="error">{error}</p>}
    </form>
  );
}
