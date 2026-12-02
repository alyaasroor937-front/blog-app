import { useState } from "react";
import  data from "../data/posts.json";
import PostCard from "../components/postcard";

function Blog(){
    const posts = data.posts;
    const [search,setSearch] = useState("");
    const[category, setCategory] = useState("الكل");
    const categories = ["الكل",...new Set(posts.map((post) =>post.category))];
    const filteredPosts = posts.filter((post) =>
    post.title.includes(search) && (category === "الكل" || post.category === category)
    );
    return(
        <div>
            <h1>Blog page</h1>
            <input type="text" placeholder="ابحث عن تدوينه...." value={search} onChange={(e) => setSearch(e.target.value)}/>
            <div>
                {categories.map((cat) => (
                    <button key={cat} onClick={() => setCategory(cat)}>{cat}</button>
                ))}
            </div>
            {filteredPosts.map((post) =>(
                <PostCard key={post.id} post={post}/>
            ))}
            {/* {posts.map((post) =>(
                <PostCard key={post.id} post={post} />
            ))} */}
        </div>
    );
}
export default Blog;