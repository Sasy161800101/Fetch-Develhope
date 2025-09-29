import { useEffect, useState } from "react"
import GithubUser from "./GithubUser"


function GithubUsers (){
    const [lista,setLista] = useState(null)
    const [utente, setUtente] = useState<string | null>(null);

    useEffect(()=>{
        async function fetchLista(){
            try {
               const data = await fetch ("https://api.github.com/users") 
               const response = await data.json()
               setLista(response)
            } catch (error) {
                console.error(error)
            }
        }
        fetchLista()
    }, [])
    return (
        <>
        <ul>

{lista && lista.map((x)=>(
    <li key={x.id}><button onClick={() =>setUtente(x.login)}>{x.login}</button></li>
))}
        </ul>
        {utente && <GithubUser username={utente}></GithubUser>}
        </>
    )
}

export default GithubUsers