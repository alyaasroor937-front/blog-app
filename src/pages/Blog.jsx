import { useState } from "react";
import data from "../data/posts.json";
import PostCard from "../components/postcard";

function Blog() {
  const posts = data.posts;
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("الكل");
  const [currentPage, setCurrentPage] = useState(1);
  const [view, setView] = useState("grid");

  const postsPerPage = 6;

  const categories = ["الكل", ...new Set(posts.map((post) => post.category))];

  const filteredPosts = posts.filter(
    (post) =>
      post.title.includes(search) &&
      (category === "الكل" || post.category === category)
  );

  const totalPages = Math.ceil(filteredPosts.length / postsPerPage);
  const start = (currentPage - 1) * postsPerPage;
  const currentPosts = filteredPosts.slice(start, start + postsPerPage);

  return (
    <div>
      <h1>أحدث المقالات</h1>

      <input
        type="text"
        placeholder="ابحث عن تدوينة..."
        value={search}
        onChange={(e) => {
          setSearch(e.target.value);
          setCurrentPage(1);
        }}
      />

      <div className="cats">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => {
              setCategory(cat);
              setCurrentPage(1);
            }}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="cats">
        <button onClick={() => setView("grid")}>Grid</button>
        <button onClick={() => setView("list")}>List</button>
      </div>

      <div className={view}>
        {currentPosts.map((post) => (
          <PostCard key={post.id} post={post} />
        ))}
      </div>

      <div className="pagination">
        {Array.from({ length: totalPages }, (_, i) => (
          <button key={i} onClick={() => setCurrentPage(i + 1)}>
            {i + 1}
          </button>
        ))}
      </div>
    </div>
  );
}

export default Blog;