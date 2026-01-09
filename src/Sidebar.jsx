import { useNavigate } from "react-router-dom"
import { useState, useEffect } from "react";

function Sidebar() {

  const navigate = useNavigate();
  const [profile,setProfile]= useState();

  useEffect(()=>{
    fetch("http://localhost:3000/profile")
    .then(data=>data.json())
    .then(data=>setProfile(data))
    .catch(e=>console.log(e))
  },[]);

  if(!profile)
    return <></>
  return ( 
    <div className="m-3 position-fixed">
        <div className="d-flex flex-column gap-3">
            <img className="logo-text" src="src\assets\insta.png" alt=""/>
            <div className="bi3"><i className="bi bi-house-door-fill"></i>Home</div>
            <div className="bi3"><i className="bi bi-search"></i>Search</div>
            <div className="bi3"><i className="bi bi-compass"></i>Explore</div>
            <div className="bi3"><i className="bi bi-film"></i>Reels</div>
            <div className="bi3"><i className="bi bi-chat-dots"></i>Messages</div>
            <div className="bi3"><i className="bi bi-heart"></i>Notifications</div>
            <div className="bi3"><i className="bi bi-plus-square"></i>Create</div>
            <div className="bi3" onClick={()=> {navigate('/profile')} }><img src={profile.profile_pic} className="rounded-circle dp"/>Profile</div>
        </div>

        <div className=" position fixed-bottom d-flex flex-column gap-3 mb-3 ">
            <div className="bi3"><i className="bi bi-threads"></i>Threads</div>
            <div className="bi3"><i className="bi bi-list"></i>More</div>
        </div>
    </div>
  )
  
}

export default Sidebar