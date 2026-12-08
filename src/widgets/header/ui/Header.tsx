import favicon from "../../../shared/assets/favicon.svg";
import "./Header.css";

export function Header() {
  return (
    <header className="site-header">
      <div className="container header-inner">
        <div className="logo">
          <span className="logo-mark" aria-hidden="true">
            <img src={favicon} alt="" width={34} height={34} />
          </span>
          <a className="logo-name" href="#/" aria-label="Литератория — на главную">
            <span className="logo-text">
              Литера<em>тория</em>
            </span>
          </a>
        </div>

        <nav className="main-nav" aria-label="Основная навигация">
          <a href="#/" className="is-active" aria-current="page">
            Каталог
          </a>
        </nav>
      </div>
    </header>
  );
}
