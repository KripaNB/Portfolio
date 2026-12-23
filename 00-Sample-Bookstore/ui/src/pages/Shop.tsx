import { useEffect, useState, type FormEvent } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { api, money, type Address, type Order } from "../api";
import { useApp } from "../app-context";
import { ErrorBox } from "../components";

function Totals({ subtotal, shipping, tax, total }: { subtotal: number; shipping: number; tax: number; total: number }) {
  return (
    <dl className="totals" data-testid="totals">
      <dt>Subtotal</dt><dd data-testid="totals-subtotal">{money(subtotal)}</dd>
      <dt>Shipping</dt><dd data-testid="totals-shipping">{money(shipping)}</dd>
      <dt>Tax (8%)</dt><dd data-testid="totals-tax">{money(tax)}</dd>
      <dt>Total</dt><dd className="grand" data-testid="totals-total">{money(total)}</dd>
    </dl>
  );
}

export function CartPage() {
  const { cart, setCart, refreshCart } = useApp();
  const [error, setError] = useState<unknown>(null);

  useEffect(() => {
    void refreshCart();
  }, [refreshCart]);

  const run = async (fn: () => Promise<unknown>) => {
    try {
      await fn();
      setError(null);
    } catch (e) {
      setError(e);
    }
  };

  if (!cart) return <p data-testid="loading">Loading…</p>;

  return (
    <div data-testid="cart-page">
      <h1>Your cart</h1>
      <ErrorBox error={error} testId="cart-error" />
      {cart.items.length === 0 ? (
        <p data-testid="cart-empty">
          Your cart is empty. <Link to="/" data-testid="cart-continue-link">Browse books</Link>
        </p>
      ) : (
        <>
          <table className="table" data-testid="cart-table">
            <thead>
              <tr><th>Book</th><th>Price</th><th>Quantity</th><th>Total</th><th /></tr>
            </thead>
            <tbody>
              {cart.items.map((i) => (
                <tr key={i.bookId} data-testid={`cart-row-${i.bookId}`}>
                  <td>
                    <Link to={`/books/${i.bookId}`} data-testid={`cart-title-${i.bookId}`}>{i.title}</Link>
                    <div className="muted">{i.author}</div>
                  </td>
                  <td data-testid={`cart-unit-price-${i.bookId}`}>{money(i.unitPrice)}</td>
                  <td>
                    <input
                      type="number"
                      min={1}
                      max={10}
                      defaultValue={i.quantity}
                      key={`${i.bookId}-${i.quantity}`}
                      aria-label={`Quantity for ${i.title}`}
                      data-testid={`cart-qty-input-${i.bookId}`}
                      onBlur={(e) => {
                        const q = Number(e.target.value);
                        if (q !== i.quantity) void run(async () => setCart(await api("PATCH", `/cart/items/${i.bookId}`, { quantity: q })));
                      }}
                    />
                  </td>
                  <td data-testid={`cart-line-total-${i.bookId}`}>{money(i.lineTotal)}</td>
                  <td>
                    <button
                      className="btn btn-danger"
                      data-testid={`cart-remove-${i.bookId}`}
                      onClick={() => run(async () => setCart(await api("DELETE", `/cart/items/${i.bookId}`)))}
                    >
                      Remove
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <Totals {...cart} />
          <div className="row">
            <button
              className="btn btn-secondary"
              data-testid="cart-clear-button"
              onClick={() => run(async () => (await api("DELETE", "/cart"), await refreshCart()))}
            >
              Clear cart
            </button>
            <Link className="btn" to="/checkout" data-testid="cart-checkout-link">Proceed to checkout</Link>
          </div>
        </>
      )}
    </div>
  );
}

export function Checkout() {
  const { cart, refreshCart } = useApp();
  const navigate = useNavigate();
  const [address, setAddress] = useState<Address>({ fullName: "", line1: "", city: "", postalCode: "", country: "" });
  const [paymentMethod, setPaymentMethod] = useState("card");
  const [error, setError] = useState<unknown>(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    void refreshCart();
  }, [refreshCart]);

  const set = (k: keyof Address) => (e: React.ChangeEvent<HTMLInputElement>) => setAddress({ ...address, [k]: e.target.value });

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setBusy(true);
    try {
      const order = await api<Order>("POST", "/orders", { shippingAddress: address, paymentMethod });
      await refreshCart();
      navigate(`/orders/${order.id}`, { state: { justPlaced: true } });
    } catch (err) {
      setError(err);
    } finally {
      setBusy(false);
    }
  };

  if (!cart) return <p data-testid="loading">Loading…</p>;
  if (cart.items.length === 0)
    return (
      <p data-testid="checkout-empty">
        Your cart is empty. <Link to="/">Browse books</Link>
      </p>
    );

  return (
    <div data-testid="checkout-page">
      <h1>Checkout</h1>
      <ErrorBox error={error} testId="checkout-error" />
      <div className="two-col">
        <form className="form" onSubmit={submit} data-testid="checkout-form">
          <h2>Shipping address</h2>
          <label>Full name<input value={address.fullName} onChange={set("fullName")} data-testid="checkout-fullname-input" /></label>
          <label>Address<input value={address.line1} onChange={set("line1")} data-testid="checkout-address-input" /></label>
          <label>City<input value={address.city} onChange={set("city")} data-testid="checkout-city-input" /></label>
          <label>Postal code<input value={address.postalCode} onChange={set("postalCode")} data-testid="checkout-postal-input" /></label>
          <label>Country<input value={address.country} onChange={set("country")} data-testid="checkout-country-input" /></label>
          <h2>Payment</h2>
          <label>
            Method
            <select value={paymentMethod} onChange={(e) => setPaymentMethod(e.target.value)} data-testid="checkout-payment-select">
              <option value="card">Credit card</option>
              <option value="paypal">PayPal</option>
              <option value="cash_on_delivery">Cash on delivery</option>
            </select>
          </label>
          <p className="muted">This is a demo: no real payment is taken.</p>
          <button className="btn" type="submit" disabled={busy} data-testid="checkout-place-order-button">Place order</button>
        </form>
        <aside data-testid="checkout-summary">
          <h2>Order summary</h2>
          <ul>
            {cart.items.map((i) => (
              <li key={i.bookId} data-testid={`checkout-item-${i.bookId}`}>{i.quantity} × {i.title} — {money(i.lineTotal)}</li>
            ))}
          </ul>
          <Totals {...cart} />
        </aside>
      </div>
    </div>
  );
}

export function OrdersPage() {
  const [orders, setOrders] = useState<Order[] | null>(null);
  const [error, setError] = useState<unknown>(null);
  useEffect(() => {
    api<{ data: Order[] }>("GET", "/orders").then((r) => setOrders(r.data)).catch(setError);
  }, []);
  return (
    <div data-testid="orders-page">
      <h1>My orders</h1>
      <ErrorBox error={error} />
      {orders && orders.length === 0 && <p data-testid="orders-empty">You have not placed any orders yet.</p>}
      {orders && orders.length > 0 && (
        <table className="table" data-testid="orders-table">
          <thead><tr><th>Order</th><th>Date</th><th>Status</th><th>Total</th></tr></thead>
          <tbody>
            {orders.map((o) => (
              <tr key={o.id} data-testid={`order-row-${o.id}`}>
                <td><Link to={`/orders/${o.id}`} data-testid={`order-link-${o.id}`}>#{o.id}</Link></td>
                <td>{o.createdAt}</td>
                <td><span className={`status status-${o.status}`} data-testid={`order-status-${o.id}`}>{o.status}</span></td>
                <td data-testid={`order-total-${o.id}`}>{money(o.total)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export function OrderDetail() {
  const { id } = useParams();
  const [order, setOrder] = useState<Order | null>(null);
  const [error, setError] = useState<unknown>(null);
  const load = () => api<Order>("GET", `/orders/${id}`).then(setOrder).catch(setError);
  useEffect(() => {
    void load();
  }, [id]);

  const cancel = async () => {
    try {
      setOrder(await api<Order>("POST", `/orders/${id}/cancel`));
      setError(null);
    } catch (e) {
      setError(e);
    }
  };

  if (error && !order) return <ErrorBox error={error} testId="order-error" />;
  if (!order) return <p data-testid="loading">Loading…</p>;
  return (
    <div data-testid="order-detail-page">
      <h1>Order #<span data-testid="order-detail-id">{order.id}</span></h1>
      <ErrorBox error={error} testId="order-error" />
      <p>Status: <span className={`status status-${order.status}`} data-testid="order-detail-status">{order.status}</span></p>
      <table className="table" data-testid="order-items-table">
        <thead><tr><th>Book</th><th>Price</th><th>Qty</th><th>Total</th></tr></thead>
        <tbody>
          {order.items?.map((i) => (
            <tr key={i.bookId} data-testid={`order-item-${i.bookId}`}>
              <td>{i.title}</td><td>{money(i.unitPrice)}</td><td>{i.quantity}</td><td>{money(i.lineTotal)}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <Totals {...order} />
      <p data-testid="order-detail-address">
        Ship to: {order.shippingAddress.fullName}, {order.shippingAddress.line1}, {order.shippingAddress.city} {order.shippingAddress.postalCode}, {order.shippingAddress.country}
      </p>
      <p data-testid="order-detail-payment">Payment: {order.paymentMethod}</p>
      {order.status === "PLACED" && (
        <button className="btn btn-danger" onClick={cancel} data-testid="order-cancel-button">Cancel order</button>
      )}
    </div>
  );
}
