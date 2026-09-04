"use client";

import {useState} from "react";
import type {Project} from "@/lib/projects";

export function ChangelogList({projects}:{projects:Project[]}){
  const [filter,setFilter]=useState("全部");
  const entries=projects.flatMap(p=>p.changelog.map(c=>({...c,project:p.title,id:p.id}))).sort((a,b)=>b.date.localeCompare(a.date)).filter(x=>filter==="全部"||x.id===filter);
  return <><label className="select-label">筛选项目<select value={filter} onChange={e=>setFilter(e.target.value)}><option>全部</option>{projects.map(p=><option value={p.id} key={p.id}>{p.title}</option>)}</select></label><div className="timeline">{entries.map((e,i)=><article key={e.project+e.date+i}><span className="timeline-dot"/><time>{e.date}</time><div><div className="log-title"><h2>{e.project}</h2><span>{e.type}</span>{e.version&&<em>v{e.version}</em>}</div><p>{e.content}</p></div></article>)}</div></>;
}