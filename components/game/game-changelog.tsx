import {Project} from "@/data/projects";

export function GameChangelog({project}:{project:Project}){
  return <section className="game-detail-card"><h2>版本更新</h2>{project.changelog.map(entry=><div className="game-version-row" key={`${entry.date}-${entry.version||entry.content}`}><div><b>{entry.version?`v${entry.version}`:entry.type}</b><time>{entry.date}</time></div><p>{entry.content}</p></div>)}</section>;
}