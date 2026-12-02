import { Link } from "react-router-dom";
import data from "../data/posts.json";

function Footer() {
  const categories = [...new Set(data.posts.map((p) => p.category))];

  return (
    <footer className="footer">
      <div className="footer-grid">
        <div>
          <div className="logo">
            <span className="logo-icon">ع</span>
            <strong>عدسة</strong>
          </div>
          <p className="footer-text">
            مدونة متخصصة في فن التصوير الفوتوغرافي، نشارك معكم أسرار المحترفين
            ونصائح عملية لتطوير مهاراتكم.
          </p>
          <div className="socials">
            <span>▶</span>
            <span>in</span>
            <span>GH</span>
            <span>X</span>
          </div>
        </div>

        <div>
          <h4>استكشف</h4>
          <Link to="/">الرئيسية</Link>
          <Link to="/blog">المدونة</Link>
          <Link to="/about">من نحن</Link>
        </div>

        <div>
          <h4>التصنيفات</h4>
          {categories.map((c) => (
            <Link to="/blog" key={c}>{c}</Link>
          ))}
        </div>

        <div>
          <h4>ابقى على اطلاع</h4>
          <p className="footer-text">اشترك للحصول على أحدث المقالات والتحديثات.</p>
          <input type="email" placeholder="أدخل بريدك الإلكتروني" />
          <button>اشترك</button>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© 2026 عدسة. صنع بكل ♥ جميع الحقوق محفوظة.</p>
        <div>
          <a href="#">سياسة الخصوصية</a>
          <a href="#">شروط الخدمة</a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;