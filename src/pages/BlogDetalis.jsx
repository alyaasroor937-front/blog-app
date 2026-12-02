import { useParams } from "react-router-dom";
import data from "../data/posts.json";

function BlogDetails() {
  const { id } = useParams();
  const post = data.posts.find((p) => p.id === Number(id));

  if (!post) {
    return <h2>التدوينة غير موجودة</h2>;
  }

  return (
    <div>
      <img src={post.image} alt={post.title} width="500" />
      <h1>{post.title}</h1>
      <small>
        {post.author.name} | {post.date} | {post.readTime}
      </small>
      <p>{post.content}</p>
    </div>
  );
}

export default BlogDetails;