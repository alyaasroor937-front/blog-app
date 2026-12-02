import { Link } from "react-router-dom";
import data from "../data/posts.json";
import PostCard from "../components/postcard";

function Home() {
  const posts = data.posts;
  const featured = posts.filter((p) => p.featured).slice(0, 3);
  const categoriesCount = new Set(posts.map((p) => p.category)).size;
  const authorsCount = new Set(posts.map((p) => p.author.name)).size;

  return (
    <div>
      <section className="hero">
        <span className="badge">مرحباً بك في عدسة</span>
        <h1>
          اكتشف <span className="yellow">فن</span> <br />
          التصوير الفوتوغرافي
        </h1>
        <p>انغمس في أسرار المحترفين ونصائح عملية لتطوير مهاراتك في التصوير.</p>
        <div className="hero-btns">
          <Link to="/blog" className="btn-yellow">استكشف المقالات</Link>
          <a href="#featured" className="btn-outline">اعرف المزيد</a>
        </div>
      </section>

      <section className="stats">
        <div className="stat"><strong>{posts.length}</strong><span>مقالة</span></div>
        <div className="stat"><strong>{categoriesCount}</strong><span>تصنيفات</span></div>
        <div className="stat"><strong>{authorsCount}</strong><span>كاتب</span></div>
        <div className="stat"><strong>10+ ألف</strong><span>قارئ</span></div>
      </section>

      <section id="featured">
        <div className="section-head">
          <h2>مقالات مختارة</h2>
          <Link to="/blog">عرض الكل</Link>
        </div>
        <div className="grid">
          {featured.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      </section>
    </div>
  );
}

export default Home;