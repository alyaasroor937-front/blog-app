function PostCard({ post }) {
  return (
    <div className="post-card">
      <img src={post.image} alt={post.title} width="300" />
      <span>{post.category}</span>
      <h3>{post.title}</h3>
      <p>{post.excerpt}</p>
      <small>
        {post.author.name} | {post.date} | {post.readTime}
      </small>
    </div>
  );
}

export default PostCard;