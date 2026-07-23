function DisplayData({ data }) {
    return (
        <div>
            {data.length > 0 && (
                <table border="1" cellPadding="6">
                    <thead>
                        <tr>
                            {Object.keys(data[0]).map((col) => (
                                <th key={col}>{col}</th>
                            ))}
                        </tr>
                    </thead>
                    <tbody>
                        {data.map((row, i) => (
                            <tr key={i}>
                                {Object.values(row).map((val, j) => (
                                    <td key={j}>{val}</td>
                                ))}
                            </tr>
                        ))}
                    </tbody>
                </table>
            )}
        </div>
    );
}
export default DisplayData;