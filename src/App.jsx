import { useEffect, useState } from 'react'
import './App.css'
import { requestDB } from './utils'
import DisplayData from './DisplayData';
import Charts from './Charts';

function App() {

    const DATABASE = "/database/ecommerce.db";
    const [data, setData] = useState([]);
    const [request, setRequest] = useState("");

    /**
     * Lance la requête SQL et met à jour les données.
     */
    const makeRequest = async () => {
        const result = await requestDB(DATABASE, request);
        setData(result);
    }

    return (
        <>
            <h1>Exo Sqlite Dashboard</h1>
            <h2>Requests</h2>
            <section id="center" className="query-bar">
                <div>
                    <textarea
                        name="request"
                        id="request"
                        placeholder="SELECT * FROM clients LIMIT 10;"
                        onChange={(e) => setRequest(e.target.value)}
                    />
                    <div className="query-actions">
                        <button onClick={() => makeRequest()}>SEND</button>
                    </div>
                </div>
                <DisplayData data={data} />
            </section>
            <h2>Charts</h2>
            <section>
                <Charts database={DATABASE} />
            </section>
        </>
    )
}

export default App
