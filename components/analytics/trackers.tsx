"use client";

import type {ReactNode} from "react";
import {useEffect} from "react";
import type {Project} from "@/data/projects";
import {trackEvent} from "@/lib/analytics";

export function TrackProjectView({project}:{project:Project}){
  useEffect(()=>{trackEvent("view_project",{project:project.slug,type:project.type});},[project.slug,project.type]);
  return null;
}

export function ProjectActionLink({project,className,children}:{project:Project;className?:string;children:ReactNode}){
  if(!project.actionUrl)return null;
  const event=project.type==="game"?"external_open":"open_tool";
  return <a className={className} href={project.actionUrl} target="_blank" rel="noreferrer" onClick={()=>trackEvent(event,{project:project.slug})}>{children}</a>;
}

export function ContactLink({href,channel,children}:{href:string;channel:"github"|"wechat"|"zhihu"|"email";children:ReactNode}){
  return <a href={href} target={href.startsWith("mailto:")?undefined:"_blank"} rel={href.startsWith("mailto:")?undefined:"noreferrer"} onClick={()=>trackEvent("contact_click",{channel})}>{children}</a>;
}

export function ContactTrack({channel,children}:{channel:"github"|"wechat"|"zhihu"|"email";children:ReactNode}){
  return <button type="button" className="contact-track" onClick={()=>trackEvent("contact_click",{channel})}>{children}</button>;
}