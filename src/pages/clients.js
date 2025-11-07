import { useState } from "react"

function Clients(){
    const clients = [
        {id:1, nom:'Client1', zone:'zone1'},
        {id:2, nom:'Client2', zone:'zone2'},
        {id:3, nom:'Client3', zone:'zone2'},
        {id:4, nom:'Client4', zone:'zone1'},
        {id:5, nom:'Client5', zone:'zone3'},
    ]

    const [clientList, setClientList] = useState(clients)
    const filterZone = (zone)=>{
            if(zone === "Tous"){
                setClientList(clients)
            }else{
                const result = clients.filter(client=>client.zone === zone)
                setClientList(result)
            }
    }

    return(
        <div>
            <h1>Clients</h1>
            <form>
                <select onChange={(e)=>filterZone(e.target.value)}>
                    <option value="Tous">Tous</option>
                    <option value="zone1">zone1</option>
                    <option value="zone2">zone2</option>
                    <option value="zone3">zone3</option>
                </select>
            </form>
            <table>
                <tr>
                    <th>Clients</th>
                    <th>Zone</th>
                </tr>
                {clientList.map(client=>{
                    return(
                        <tr>
                            <td>{client.nom}</td>
                            <td>{client.zone}</td>
                        </tr>
                    )
                })}
            </table>
           
        </div>
    )
}
export default Clients