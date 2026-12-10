import { Link, NavLink } from "react-router-dom";
import favicon from "../../../../shared/assets/favicon.svg";
import { useCart } from "../../../../entities/cart";
import "./Header.css";

const navClass = ({ isActive }: { isActive: boolean }) =>
  isActive ? "is-active" : undefined;

export function Header() {
  const { count } = useCart();

  return (
    <header className="site-header">
      <div className="container header-inner">
        <div className="logo">
          <span className="logo-mark" aria-hidden="true">
            <img src={favicon} alt="" width={34} height={34} />
          </span>
          <Link className="logo-name" to="/" aria-label="Литератория — на главную">
            <span className="logo-text">
              Литера<em>тория</em>
            </span>
          </Link>
        </div>

        <nav className="main-nav" aria-label="Основная навигация">
          <NavLink to="/" end className={navClass}>
            Каталог
          </NavLink>
          <NavLink to="/cart" className={navClass}>
            Корзина
            {count > 0 ? <span className="cart-badge">{count}</span> : null}
          </NavLink>
          <NavLink to="/orders" className={navClass}>
            Заказы
          </NavLink>
        </nav>
      </div>
    </header>
  );
}
