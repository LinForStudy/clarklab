"use client";

import type {ReactNode} from "react";
import {useRouter} from "next/navigation";

type RouteButtonProps = {
  href: string;
  className?: string;
  children: ReactNode;
};

export function RouteButton({href,className,children}:RouteButtonProps){
  const router=useRouter();
  return <button type="button" className={className} onClick={()=>router.push(href)} onMouseEnter={()=>router.prefetch(href)}>{children}</button>;
}