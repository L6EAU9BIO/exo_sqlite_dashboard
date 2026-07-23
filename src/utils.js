import initSqlJs from "sql.js";

/**
 *
 * @param {string} database path vers la base de donnée sqlite (depuis le dossier public)
 * @param {string} request Requête SQL à exécuter
 * @returns {Promise<Array<Object>>} Données sous forme de tableau d'objet
 */
export async function requestDB( database, request ) {
    try {
        const SQL = await initSqlJs({
            locateFile: (file) => `/${file}`,
        });
        const response  = await fetch(database);
        const buffer    = await response.arrayBuffer();
        const db        = new SQL.Database(new Uint8Array(buffer));
        const result    = db.exec(request);
        if (!result.length) {
            return [];
        }
        const { columns, values } = result[0];
        const data = values.map((row) =>
            Object.fromEntries(row.map((val, i) => [columns[i], val]))
        );
        return data
    } catch (err) {
        console.error(err);
        return []
    }
}