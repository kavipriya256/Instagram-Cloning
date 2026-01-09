import {useState, useEffect} from "react"
import { useNavigate } from "react-router-dom";
import axios from "axios"

function Suggestions() {

  const navigate=useNavigate();

  const [profile, setProfile] = useState();
  const [sugg, setSugg] = useState([]);

  useEffect( () => {
    fetch("http://localhost:3000/profile")
    .then( data => data.json())
    .then(data => setProfile(data))
    .catch(err => console.log(err))

    fetch("http://localhost:3000/suggestions")
    .then(data=>data.json())
    .then(data=>setSugg(data))
    .catch(err=>console.log(err))

  } ,[]);

  const handleFollow = async (id,username) => {
    axios.post("http://localhost:3000/followers",{"id":id, "username":username})
    .then(()=>alert("followed "+username))
    .catch(e=>console.log(e))

    axios.delete(`http://localhost:3000/suggestions/${id}`)
    .catch(e=>console.log(e))

    setSugg(prev=> prev.filter(sugg => sugg.id !==id))
  }

  if(!profile || !sugg)
    return(<>Loading</>);

  return (
    <div>
      <div className="suggestions m-4">

          <div className="d-flex ptr"> 
            <div onClick={()=> {navigate("/profile")} } className="d-flex">
              <img className=" dp rounded-circle" src={profile.profile_pic} alt="profile"/>
              <h5>{profile.username}</h5>
            </div>
            <small className="ms-auto text-primary">Switch</small>
          </div>
          <br></br>

        <div className="d-flex">
            <p>Suggested for you</p>
            <b className="ms-auto ptr">See All</b>
        </div>
        
        <div>
          {
            sugg.map( s => (<div key={s.id} className="my-1">
                <div className="d-flex">
                  <img className=" dp rounded-circle" src={s.profile_pic} alt="profile"/>
                  <h5>{s.username}</h5>
                  <p onClick={()=>{handleFollow(s.id, s.username)}} className="text-primary ms-auto ptr">Follow</p>
                </div>
            </div>) )
          }
        </div>

        </div>
    </div>
  )
}

export default Suggestions