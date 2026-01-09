import {useState, useEffect} from 'react'
import { useNavigate } from 'react-router-dom';

function Stories() {

  const [stories, setStories] = useState([]);

  const navigate = useNavigate();
  let total=0;

  useEffect( () => {
    fetch("http://localhost:3000/stories")
    .then(data=>data.json())
    .then(data=>setStories(data))
    .catch(err=>console.log(err))

  }, []);

  if(!stories)
    return(<p>Loading...</p>);

  total=stories.length

  return (
    <div className="stories d-flex">
      {
        stories.map( s=> (<div key={s.id} className="story">
          <div className="gradient-border" onClick={()=>{navigate(`/story/${s.id}/${total}`)}}> 
            <img className="story-dp rounded-circle" src={s.user.profile_pic} alt="profile"/>
          </div>
          <p className='text-truncate' style={{width:"60px"}}>{s.user.username}</p>
        </div>))
      }
    </div>
  )
}

export default Stories