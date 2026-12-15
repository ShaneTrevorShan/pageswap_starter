import { useEffect, useState } from 'react';
import { fetchBooks } from './api.jsx';
import LoginForm from './components/LoginForm.jsx';
import BookForm from './components/BookForm.jsx';
import BookList from './components/BookList.jsx';

export default function App() {
  const [books, setBooks] = useState([]);
  const [session, setSession] = useState(null);
  const [error, setError] = useState('');

  async function loadBooks() {
    try {
      setError('');
      setBooks(await fetchBooks());
    } catch (err) {
      setError(err.message);
    }
  }

  useEffect(() => {
    loadBooks();
  }, []);

  return (
    <div className="page">
      <header>
        <h1>PageSwap</h1>
        <p>Buy and sell second-hand books</p>
      </header>

      <section className="card">
        {session ? (
          <BookForm token={session.token} onPosted={loadBooks} />
        ) : (
          <LoginForm onLogin={setSession} />
        )}
      </section>

      <section>
        <h2>Books for sale</h2>
        {error && <p className="error">{error}</p>}
        <BookList books={books} />
      </section>
    </div>
  );
}
