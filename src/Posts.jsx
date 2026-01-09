import {useState, useEffect} from "react"

function Posts() {

  const [posts, setPosts] = useState([]);

  useEffect( ()=> {
    fetch("http://localhost:3000/posts")
    .then((data)=>data.json())
    .then((data => setPosts(data)))
    .catch(err => console.log(err))
  },[]);

  return (
    <div  className="d-flex justify-content-center">
      { posts.length>0 ? 
      (<div>
        {
          posts.map( (p)=> (
            <div className="my-3" key={p.id}>

                <div className="d-flex"> 
                    <img className=" dp rounded-circle" src={p.user.profile_pic} alt="profile"/>
                    <h5>{p.user.username}</h5>
                </div>

                <div>
                    <img className="image" src={p.image} alt="post"/>
                    <div>
                        <i className="bi bi-heart bi1 ptr"></i>
                        <i className="bi bi-chat bi1 ptr"></i>
                        <i className="bi bi-send bi1 ptr"></i>
                    </div>
                    <div>
                        <b>{p.likes}Likes</b>
                    </div>
                    <p>{p.caption}</p>
                    
                </div>

            </div>
          ) )
        }
      </div>) 
      : 
      (<div>Loading</div>) }
    </div>
  )
}

export default Posts