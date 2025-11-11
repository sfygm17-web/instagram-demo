import { useState , useEffect} from "react";
import MyPosts from "./MyPosts";
 import axios from 'axios';
 
 
//  const posts = ["Post 1","Post 2","Post 3","Post 4","Post 5","Post 6","Post 7","Post 8","Post 9"];
//  // const posts = ["Post 1","Post 2","Post 3"];
//  const reels = ["reels 1","reels 2","reels 3","reels 4","reels 5","reels 6","reels 7","reels 8","reels 9"];
//  const tags = ["tags 1","tags 2","tags 3","tags 4","tags 5","tags 6","tags 7","tags 8","tags 9"];
 
 
 
 export default function Posts(){
     const [posts,setPosts]=useState([]);
     const [filtered ,setFiltered]=useState([]);
    //  const [active,setActive]=useState("post")
     useEffect(()=>{
         axios.get('https://jsonplaceholder.typicode.com/posts')
         .then((res)=>{
            setPosts(res.data);
            setFiltered(posts);
         })
         
        },[]);
    return(
        <>
            <div className="tab-nav">
                <button onClick={()=>setFiltered(posts.filter((item)=>item.userId===1))}>Posts</button>
                <button onClick={()=>setFiltered(posts.filter((item)=>item.userId===2))}>Reels</button>
                <button onClick={()=>setFiltered(posts.filter((item)=>item.userId===3))}>Tagged</button> 
            </div>
            <div>
                <MyPosts posts={filtered}/>
            </div>
        </>
    );
}