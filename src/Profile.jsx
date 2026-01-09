import { useEffect,useState } from 'react'
import axios from 'axios'

function Profile() {

    const [profile, setProfile]=useState(null)
    const [followers, setFollowers] = useState([])

    useEffect( ()=> {
        axios.get("http://localhost:3000/profile")
        .then(data=>setProfile(data.data))
        .catch(e=>console.log(e))

        axios.get("http://localhost:3000/followers")
        .then(data=>setFollowers(data.data))
        .catch(e=>console.log(e))

    }, []);

    function handleonChange(e) {
        setProfile(prev => ({
            ...prev,
            [e.target.name] : e.target.value
        }))
    }

    const handleUpdate = async () => {
        axios.put("http://localhost:3000/profile",profile)
        .then(console.log("updated"))
        .catch(e=>console.log(e))
    }

    const handleUnfollow = async (id) => {
        axios.delete(`http://localhost:3000/followers/${id}`)
        .catch(e=>console.log(e))

        setFollowers(prev=> prev.filter(followers=> followers.id !==id));
        
    }


    if(!profile)
        return <p>Loading...</p>

  return (
    <div className='m-5'>
        <img src={profile.profile_pic} alt="profile" className="profile rounded-circle"/>
        <h5>{profile.username}</h5>

        <input type="text"
                value={profile.username}
                name="username"
                className='form-control my-4 bg-dark text-white txt'
                onChange={handleonChange}
        />

        <button className=' btn1 btn btn-secondary my-4 bg-dark text-white' onClick={handleUpdate}>Update</button>
        
        <h3 className='my-3'>Followers:</h3>
        {
            followers && followers.map( f => (
            <div key={f.id} className='d-flex'>
                {f.username}
                <p className='ptr text-primary uf' onClick={()=>{handleUnfollow(f.id)}}>unfollow</p>
            </div>))
        }
    </div>
  )
}

export default Profile