import { Link } from "react-router-dom";
function PostCard({ post }) {
  return (
    <div className="post-card">
      <img src={post.image} alt={post.title} width="300" />
      <span>{post.category}</span>
      <h3>
        <Link to={`/blog/${post.id}`}>{post.title}</Link>
      </h3>
      <p>{post.excerpt}</p>
      <small>
        {post.author.name} | {post.date} | {post.readTime}
      </small>
    </div>
  );
}

export default PostCard;