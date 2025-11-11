export default function MyPosts({posts}){
    return(
        <>
        <div className="posts-grid">
        {posts.map((item) => (
            <div className="post-box" key={item.id}>
            {item.title}            
            </div>
        ))}
        </div>
           
        </>
    );
}