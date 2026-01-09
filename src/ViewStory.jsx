import { useParams, Link, useNavigate } from "react-router-dom"
import { useState, useEffect } from "react";

function ViewStory() {

    const {id,tot} = useParams();

    const [storyy, setStoryy] = useState(null);

    const navigate = useNavigate();

    useEffect( () => {
        fetch(`http://localhost:3000/stories?id=${id}`)
        .then(data=>data.json())
        .then(data=>setStoryy(data[0]))
        .catch(err=>console.log(err))
    } , [id]);


    if(!storyy)
        return <p>Loading...</p>

    if(id>tot || id<=0)
        navigate("/");
      
  return (
    <div className="d-flex justify-content-center bg-dark text-white">
        <Link className="bi2" to={`http://localhost:5173/story/${Number(id)-1}/${tot}`}>
          <i className="bi bi-caret-left-fill text-white"></i>
        </Link>
        <img className="vh-100 storyimg" src={storyy.image} alt="story"/>
        <Link className="bi2" to={`http://localhost:5173/story/${Number(id)+1}/${tot}`}>
          <i className="bi bi-caret-right-fill text-white"></i>
        </Link>
    </div>
  )
}

export default ViewStory