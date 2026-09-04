import {ProjectStatus,statusText} from "@/lib/projects";

export function ProjectStatusBadge({status}:{status:ProjectStatus}){
  return <span className={`project-status-badge project-status-badge--${status}`}><i aria-hidden="true" />{statusText[status]}</span>;
}