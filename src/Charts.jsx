import { useEffect, useState } from "react";
import {
    LineChart,
    Line,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
} from "recharts";
import { requestDB } from "./utils";

/**
 * composant qui contient l'ensemble des charts
 * DOCUMENTATION : https://recharts.github.io/en-US/examples/
 * @param {string} database
 */
function Charts({ database }) {

    const [caMensuel, setCaMensuel] = useState(null);

    useEffect(() => {
        requestDB(
            database,
            `SELECT strftime('%Y-%m', date_commande) AS mois,
                    ROUND(SUM(lc.quantite * lc.prix_unitaire), 2) AS ca
             FROM commandes c
             JOIN lignes_commande lc ON lc.commande_id = c.id
             WHERE c.statut = 'livrée'
             GROUP BY mois
             ORDER BY mois;`
        ).then((data) => setCaMensuel(data));
    }, []);

    return (
        <>
            <div className="chart-card">
                <h3>CA mensuel</h3>
                {caMensuel === null ? (
                    <p>Chargement...</p>
                ) : (
                    <ResponsiveContainer width="90%" height={280}>
                        <LineChart data={caMensuel}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis dataKey="mois" />
                            <YAxis />
                            <Tooltip />
                            <Line
                                type="monotone"
                                dataKey="ca"
                                stroke="var(--accent)"
                                strokeWidth={2}
                                dot={false}
                            />
                        </LineChart>
                    </ResponsiveContainer>
                )}
            </div>
        </>
    );
}
export default Charts;