"use client";

import Link from "next/link";
import { Menu, X, Hexagon } from "lucide-react";
import { usePathname } from "next/navigation";
import { useState } from "react";

const links = [
  ["/", "首页"],
  ["/tools/", "工具中心"],
  ["/games/", "游戏中心"],
  ["/notes/", "工作笔记"],
  ["/changelog/", "更新日志"],
  ["/about/", "关于"],
];

const isActive = (path: string, href: string) =>
  href === "/" ? path === href : path === href || path.startsWith(href);

export function Header() {
  const [open, setOpen] = useState(false);
  const path = usePathname();
  return (
    <header className="site-header">
      <div className="container nav">
        <Link className="brand" href="/">
          <span className="logo">
            <Hexagon size={20} />
          </span>
          ClarkLab
        </Link>
        <nav className="desktop-nav" aria-label="主导航">
          {links.map(([href, label]) => (
            <Link className={isActive(path, href) ? "active" : ""} href={href} key={href}>
              {label}
            </Link>
          ))}
        </nav>
        <button className="menu-btn" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="打开导航">
          {open ? <X /> : <Menu />}
        </button>
      </div>
      {open && (
        <nav className="mobile-nav" aria-label="移动导航">
          {links.map(([href, label]) => (
            <Link className={isActive(path, href) ? "active" : ""} onClick={() => setOpen(false)} href={href} key={href}>
              {label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}

export function Footer() {
  return (
    <footer>
      <div className="container footer-inner">
        <span>ClarkLab © 2026 独立开发者实验室</span>
        <div>
          <Link href="/tools/">工具中心</Link>
          <Link href="/games/">游戏中心</Link>
          <Link href="/notes/">工作笔记</Link>
          <Link href="/about/">联系我</Link>
        </div>
      </div>
    </footer>
  );
}
