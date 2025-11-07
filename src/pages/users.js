import { useState } from "react"

function Users(){
    const users = [
        {id:1, nom:'user1', role:'Responsable', nbrCommande : 5},
        {id:2, nom:'user2', role:'Commercial', nbrCommande : 10},
        {id:3, nom:'user3', role:'Commercial', nbrCommande : 3},
        {id:4, nom:'user4', role:'Commercial', nbrCommande : 25},
        {id:5, nom:'user5', role:'Commercial', nbrCommande : 8},
    ]
    const [filterRole, setFilterRole] = useState("Tous")
    const [filterName, setFilterName] = useState("")

    const userList = users.filter(user=>filterRole=="Tous"||user.role === filterRole).filter(user=>user.nom.includes(filterName))
    return(
        <div>
            <h1>Users</h1>
            <form>
                <select onChange={(e)=>setFilterRole(e.target.value)}>
                    <option value="Tous">Tous</option>
                    <option value="Responsable">Responsable</option>
                    <option value="Commercial">Commercial</option>
                </select>
                <input onChange={(e)=>setFilterName(e.target.value)}  placeholder="Chercher Un Utilisateur" name="userSearch" />
            </form>
            <table>
                <tr>
                    <th>user</th>
                    <th>Rôle</th>
                    <th>Commande</th>
                </tr>
                {userList.map(user=>{
                    return(
                        <tr>
                            <td>{user.nom}</td>
                            <td>{user.role}</td>
                            <td>{user.nbrCommande}</td>
                        </tr>
                    )
                })}
            </table>
           
        </div>
    )
}
export default Users