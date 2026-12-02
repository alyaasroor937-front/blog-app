import { useParams, Link } from "react-router-dom";
import data from "../data/posts.json";

function BlogDetails() {
  const { id } = useParams();
  const post = data.posts.find((p) => p.id === Number(id));

  if (!post) {
    return <h2 className="not-found">التدوينة غير موجودة</h2>;
  }

  return (
    <article className="details">
      <Link to="/blog" className="back">← الرجوع للمدونة</Link>
      <span className="tag">{post.category}</span>
      <h1>{post.title}</h1>

      <div className="author">
        <img src={post.author.avatar} alt={post.author.name} />
        <div>
          <strong>{post.author.name}</strong>
          <small>{post.date} • {post.readTime}</small>
        </div>
      </div>

      <img className="cover" src={post.image} alt={post.title} />

      <div className="content">
        {post.content.split("\n").map((line, i) =>
          line.startsWith("## ") ? (
            <h2 key={i}>{line.replace("## ", "")}</h2>
          ) : (
            line && <p key={i}>{line}</p>
          )
        )}
      </div>
    </article>
  );
}

export default BlogDetails;