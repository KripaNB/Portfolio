import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react";
import { api, tokenStore, type Cart, type User } from "./api";

interface AppState {
  user: User | null;
  ready: boolean;
  cart: Cart | null;
  login: (token: string, user: User) => void;
  logout: () => void;
  refreshCart: () => Promise<void>;
  setCart: (c: Cart | null) => void;
}

const Ctx = createContext<AppState>(null!);
export const useApp = () => useContext(Ctx);

export function AppProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [cart, setCart] = useState<Cart | null>(null);
  const [ready, setReady] = useState(false);

  const refreshCart = useCallback(async () => {
    try {
      setCart(await api<Cart>("GET", "/cart"));
    } catch {
      setCart(null);
    }
  }, []);

  useEffect(() => {
    if (!tokenStore.get()) {
      setReady(true);
      return;
    }
    api<User>("GET", "/auth/me")
      .then((u) => {
        setUser(u);
        return refreshCart();
      })
      .catch(() => tokenStore.clear())
      .finally(() => setReady(true));
  }, [refreshCart]);

  const login = (token: string, u: User) => {
    tokenStore.set(token);
    setUser(u);
    void refreshCart();
  };
  const logout = () => {
    tokenStore.clear();
    setUser(null);
    setCart(null);
  };

  return <Ctx.Provider value={{ user, ready, cart, login, logout, refreshCart, setCart }}>{children}</Ctx.Provider>;
}
