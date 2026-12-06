import ClientMark from "@/components/ClientMark";

/**
 * The clients we have worked with in one sector, as a compact logo row near
 * the top of a page, so a visitor sees the proof before the pitch. Renders
 * nothing when there are none.
 */
export default function SectorClients({ clients, label = "Clients in this sector" }) {
  if (!clients.length) return null;

  return (
    <div className="sector-clients">
      <div className="sector-clients-label">
        {label} <span>({clients.length})</span>
      </div>
      <ul className="sector-clients-row">
        {clients.map((c) => (
          <li key={c.name} title={c.name}>
            <ClientMark client={c} />
            <span className="sector-clients-name">{c.name}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
