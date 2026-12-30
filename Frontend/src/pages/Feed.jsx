import React from 'react'
import { useState , useEffect} from 'react'
import axios from 'axios'

const Feed = () => {

    const [posts, setPosts] = useState([{
        _id : "1", 
        image : "https://gratisography.com/wp-content/uploads/2025/05/gratisography-moon-robot-800x525.jpg",
        caption : "Astronaut "
    }])

    useEffect(() => {
        axios .get("http://localhost:3000/posts")
        .then((res) => {
            setPosts(res.data.posts)
        })
    }, [])
     
  return (
   <section className='feed-section'>
    {
        posts.length> 0 ? (
            posts.map((post) => (
                <div key = {post._id} className='post-card'>
                    <img src={post.image} alt = {post.caption}/>
                    <p>{post.caption}</p>
                </div>
            ))
    ) :(
    <p className='empty-state'>No posts yet.</p>
    )
}
    </section>

  )
}

export default Feed
