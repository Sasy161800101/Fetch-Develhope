import { useEffect, useState } from "react"

type GithubProp = {
    username : string
}
function GithubUser({username} : GithubProp){
const [user,setUser] = useState(null)
useEffect(()=>{
async function fetchAPI(){
    try {
     const data = await fetch(`https://api.github.com/users/${username}`)   
if (!data.ok) {
throw new Error("Utente non trovato!")}
     const response = await data.json()
     setUser(response)
    } catch (error) {
        console.error(error)
    }
    }
fetchAPI()
},[username])
if(!user) return null
     return (
        <>
        <h2>{user.name}</h2>
        <img src ={user.avatar_url}  alt={user.login}></img>
        <p>{user.login}</p>
        </>
     )

 
}

export default GithubUser