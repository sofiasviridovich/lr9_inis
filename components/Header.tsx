import Link from "next/link";
import { useCart } from "@/context/CartContext";

export default function Header() {
  const { totalCount } = useCart();
  return (
    <header className="border-bottom border-secondary-subtle">
      <div className="container py-3 py-md-4">
        <div className="d-flex align-items-center justify-content-between gap-3">
          <Link
            href="/"
            className="d-flex align-items-center gap-2 gap-md-3 text-decoration-none"
          >
            <img
              className="header-logo"
              src="/images/logo.svg"
              alt="DigitalStore logo"
              width={64}
              height={64}
            />
            <span className="h2 fw-bold mb-0 text-white">DigitalStore</span>
          </Link>

          <nav
            className="d-flex align-items-center gap-1 gap-md-2"
            aria-label="Основная навигация"
          >
            <Link href="/products" className="btn btn-link text-white">
              Каталог
            </Link>
            <button className="btn btn-link text-white p-2" type="button" aria-label="Поиск">
              <img
                className="header-icon"
                src="/images/search.png"
                alt=""
                width={40}
                height={40}
              />
            </button>
            <Link
              href="/cart"
              className="btn btn-link text-white p-2 position-relative"
              aria-label="Корзина"
            >
              <img
                className="header-icon"
                src="/images/cart.png"
                alt=""
                width={40}
                height={40}
              />
              {totalCount > 0 && (
                <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-primary">
                  {totalCount}
                  <span className="visually-hidden">товаров в корзине</span>
                </span>
              )}
            </Link>
            <button className="btn btn-link text-white p-2" type="button" aria-label="Профиль">
              <img
                className="header-icon"
                src="/images/user.png"
                alt=""
                width={40}
                height={40}
              />
            </button>
          </nav>
        </div>
      </div>
    </header>
  );
}
