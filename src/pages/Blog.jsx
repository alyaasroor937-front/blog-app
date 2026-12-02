import { useState } from "react";
import  data from "../data/posts.json";
import PostCard from "../components/postcard";

function Blog(){
    const posts = data.posts;
    const [search,setSearch] = useState("");
    const filteredPosts = posts.filter((post) =>
    post.title.includes(search)
    );
    return(
        <div>
            <h1>Blog page</h1>
            <input type="text" placeholder="ابحث عن تدوينه...." value={search} onChange={(e) => setSearch(e.target.value)}/>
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