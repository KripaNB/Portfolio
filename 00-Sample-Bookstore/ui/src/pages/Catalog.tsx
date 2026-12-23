import { useEffect, useState, type FormEvent } from "react";
import { Link, useParams } from "react-router-dom";
import { api, money, type Book, type BookPage, type Review } from "../api";
import { useApp } from "../app-context";
import { ErrorBox, Stars } from "../components";

export function Catalog() {
  const [result, setResult] = useState<BookPage | null>(null);
  const [error, setError] = useState<unknown>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api<BookPage>("GET", "/books?limit=8")
      .then(setResult)
      .catch(setError)
      .finally(() => setLoading(false));
  }, []);

  return (
    <div data-testid="catalog-page">
      <h1>Browse books</h1>
      <ErrorBox error={error} testId="catalog-error" />
      {loading && <p data-testid="catalog-loading">Loading books…</p>}
      {result && (
        <>
          {result.data.length === 0 && <p data-testid="catalog-empty">No books available.</p>}
          <div className="grid" data-testid="book-list">
            {result.data.map((b) => (
              <BookCard key={b.id} book={b} />
            ))}
          </div>
        </>
      )}
    </div>
  );
}

function BookCard({ book }: { book: Book }) {
  return (
    <article className="card" data-testid={`book-card-${book.id}`}>
      <div className="cover" aria-hidden>{book.title.charAt(0)}</div>
      <h3>
        <Link to={`/books/${book.id}`} data-testid={`book-title-${book.id}`}>{book.title}</Link>
      </h3>
      <p className="muted" data-testid={`book-author-${book.id}`}>{book.author}</p>
      <p className="tag" data-testid={`book-category-${book.id}`}>{book.category}</p>
      <Stars value={book.averageRating} />
      <p className="price" data-testid={`book-price-${book.id}`}>{money(book.price)}</p>
      <p className={book.inStock ? "stock ok" : "stock out"} data-testid={`book-stock-${book.id}`}>
        {book.inStock ? "In stock" : "Out of stock"}
      </p>
    </article>
  );
}

export function BookDetail() {
  const { id } = useParams();
  const { user, setCart } = useApp();
  const [book, setBook] = useState<Book | null>(null);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [error, setError] = useState<unknown>(null);
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [reviewError, setReviewError] = useState<unknown>(null);

  const load = () =>
    Promise.all([api<Book>("GET", `/books/${id}`), api<{ data: Review[] }>("GET", `/books/${id}/reviews`)])
      .then(([b, r]) => (setBook(b), setReviews(r.data), setError(null)))
      .catch(setError);

  useEffect(() => {
    void load();
  }, [id]);

  const addToCart = async () => {
    setAdded(false);
    try {
      setCart(await api("POST", "/cart/items", { bookId: Number(id), quantity: qty }));
      setAdded(true);
      setError(null);
    } catch (e) {
      setError(e);
    }
  };

  const submitReview = async (e: FormEvent) => {
    e.preventDefault();
    try {
      await api("POST", `/books/${id}/reviews`, { rating, comment });
      setComment("");
      setReviewError(null);
      await load();
    } catch (err) {
      setReviewError(err);
    }
  };

  if (error && !book) return <ErrorBox error={error} testId="book-error" />;
  if (!book) return <p data-testid="loading">Loading…</p>;

  return (
    <div data-testid="book-detail-page">
      <Link to="/" data-testid="back-to-catalog">← Back to books</Link>
      <div className="detail">
        <div className="cover big" aria-hidden>{book.title.charAt(0)}</div>
        <div>
          <h1 data-testid="book-detail-title">{book.title}</h1>
          <p data-testid="book-detail-author">by {book.author}</p>
          <p className="tag" data-testid="book-detail-category">{book.category}</p>
          <Stars value={book.averageRating} />
          <p className="price big" data-testid="book-detail-price">{money(book.price)}</p>
          <p className={book.inStock ? "stock ok" : "stock out"} data-testid="book-detail-stock">
            {book.inStock ? `In stock (${book.stock} available)` : "Out of stock"}
          </p>
          <p data-testid="book-detail-description">{book.description}</p>
          <p className="muted">ISBN <span data-testid="book-detail-isbn">{book.isbn}</span> · Published <span data-testid="book-detail-year">{book.publishedYear}</span></p>

          <ErrorBox error={error} testId="add-to-cart-error" />
          {added && <div className="alert alert-ok" role="status" data-testid="add-to-cart-success">Added to cart.</div>}
          {user ? (
            <div className="row">
              <label htmlFor="qty">Qty</label>
              <input
                id="qty"
                type="number"
                min={1}
                max={10}
                value={qty}
                onChange={(e) => setQty(Number(e.target.value))}
                data-testid="book-quantity-input"
              />
              <button className="btn" disabled={!book.inStock} onClick={addToCart} data-testid="add-to-cart-button">
                Add to cart
              </button>
            </div>
          ) : (
            <p data-testid="login-to-buy">
              <Link to="/login" data-testid="login-to-buy-link">Log in</Link> to add this book to your cart.
            </p>
          )}
        </div>
      </div>

      <section data-testid="reviews-section">
        <h2>Reviews ({reviews.length})</h2>
        {reviews.length === 0 && <p data-testid="reviews-empty">No reviews yet.</p>}
        <ul className="reviews">
          {reviews.map((r) => (
            <li key={r.id} data-testid={`review-${r.id}`}>
              <strong data-testid={`review-author-${r.id}`}>{r.reviewer}</strong> · <span data-testid={`review-rating-${r.id}`}>{"★".repeat(r.rating)}</span>
              <p data-testid={`review-comment-${r.id}`}>{r.comment}</p>
            </li>
          ))}
        </ul>
        {user && (
          <form onSubmit={submitReview} className="form" data-testid="review-form">
            <h3>Write a review</h3>
            <ErrorBox error={reviewError} testId="review-error" />
            <label>
              Rating
              <select value={rating} onChange={(e) => setRating(Number(e.target.value))} data-testid="review-rating-select">
                {[5, 4, 3, 2, 1].map((n) => (
                  <option key={n} value={n}>{n}</option>
                ))}
              </select>
            </label>
            <label>
              Comment
              <textarea value={comment} onChange={(e) => setComment(e.target.value)} data-testid="review-comment-input" />
            </label>
            <button className="btn" type="submit" data-testid="review-submit-button">Submit review</button>
          </form>
        )}
      </section>
    </div>
  );
}
