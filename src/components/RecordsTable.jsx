export default function RecordsTable({ records }) {
  if (!records.length) return null;

  return (
    <div className="max-w-7xl mx-auto px-6 mt-12">
      <h2 className="text-2xl font-semibold mb-4">Got a Candidate Profile...</h2>
      <div className="overflow-x-auto">
        <table className="w-full border text-sm">
          <thead className="bg-gray-100">
            <tr>
              {Object.keys(records[0]).map(k => (
                <th key={k} className="border p-2 text-left capitalize">{k}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {records.map((r, i) => (
              <tr key={i}>
                {Object.values(r).map((v, j) => (
                  <td key={j} className="border p-2">{v}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
