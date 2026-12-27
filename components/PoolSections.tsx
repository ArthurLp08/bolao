import PoolTabs from "./PoolTabs";
import { UpcomingMatches, MatchResults } from "./MatchesList";
import Ranking from "./Ranking";
import { getPoolMatchesView } from "./matches-data";

export default async function PoolSections({
  id,
  currentUserId,
}: {
  id: number;
  currentUserId: string;
}) {
  const data = await getPoolMatchesView(id);
  const hasMatches = data.upcoming.length + data.finished.length > 0;

  return (
    <PoolTabs
      palpites={<UpcomingMatches data={data} hasMatches={hasMatches} />}
      resultados={<MatchResults data={data} />}
      ranking={<Ranking poolId={id} currentUserId={currentUserId} />}
    />
  );
}
