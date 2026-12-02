import { NavLink, Link } from "react-router-dom";

function Navbar() {
  return (
    <header className="header">
      <Link to="/" className="logo">
        <span className="logo-icon">ع</span>
        <div>
          <strong>عدسة</strong>
          <small>عالم التصوير الفوتوغرافي</small>
        </div>
      </Link>

      <nav>
        <NavLink to="/" end>الرئيسية</NavLink>
        <NavLink to="/blog">المدونة</NavLink>
        <NavLink to="/about">من نحن</NavLink>
      </nav>

      <Link to="/blog" className="start-btn">ابدأ القراءة</Link>
    </header>
  );
}

export default Navbar;