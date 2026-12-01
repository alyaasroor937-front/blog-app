import  data from "../data/posts.json";
import PostCard from "../components/postcard";

function Blog(){
    const posts = data.posts;
    return(
        <div>
            <h1>Blog page</h1>
            {posts.map((post) =>(
                <PostCard key={post.id} post={post} />
            ))}
        </div>
    );
}
export default Blog;