import  data from "../data/posts.json";

function Blog(){
    const posts = data.posts;
    return(
        <div>
            <h1>Blog page</h1>
            {posts.map((post) =>(
                <h3 key={post.id}>{post.title}</h3>
            ))}
        </div>
    );
}
export default Blog;