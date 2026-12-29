import { useState } from "react";
import {
  Link,
  Route,
  Routes,
  ScrollRestoration,
  useLocation,
} from "react-router-dom";
import { ArrowRight, Github, Linkedin, Moon, Sun, Menu, X } from "lucide-react";

import { siteConfig } from "@/config/site";
import AboutPage from "@/pages/about";
import { Projects, Blog, Post } from "@/pages/work";
import Leaves from "@/components/Leaves";

function Header({ dark, toggle }: { dark: boolean; toggle: () => void }) {
  const [open, setOpen] = useState(false);

  const { pathname } = useLocation();

  return (
    <header className="wrap">
      <Link className="brand" to="/">
        <img alt="" src="/pines.svg" />
        Chris Ray
      </Link>
      <nav className={open ? "open" : ""} id="navigation">
        {["Home", "Projects", "Blog", "About"].map((label) => {
          const href = label === "Home" ? "/" : "/" + label.toLowerCase();

          return (
            <Link
              key={label}
              aria-current={
                pathname === href || pathname.startsWith(href + "/")
                  ? "page"
                  : undefined
              }
              to={href}
              onClick={() => setOpen(false)}
            >
              {label}
            </Link>
          );
        })}
      </nav>
      <div className="tools">
        <button aria-label={dark ? "Light mode" : "Dark mode"} onClick={toggle}>
          {dark ? <Sun /> : <Moon />}
        </button>
        <button
          aria-controls="navigation"
          aria-expanded={open}
          aria-label="Toggle menu"
          className="menu"
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero">
      <div className="wrap intro">
        <div className="role">Software Engineer</div>
        <h1>Chris Ray</h1>
        <p>
          Software Engineer building full-stack applications with C#/.NET, SQL
          Server, React, and Vue.js. Focused on shipping reliable production
          features, optimizing performance, and collaborating across teams.
        </p>
        <div className="actions">
          <Link className="primary" to="/about">
            About me <ArrowRight />
          </Link>
          <a href={siteConfig.links.github} rel="noreferrer" target="_blank">
            <Github />
            GitHub
          </a>
          <a href={siteConfig.links.linkedin} rel="noreferrer" target="_blank">
            <Linkedin />
            LinkedIn
          </a>
        </div>
      </div>
    </section>
  );
}

export default function App() {
  const [dark, setDark] = useState(
    () => document.documentElement.dataset.theme === "dark",
  );
  const home = useLocation().pathname === "/";

  return (
    <div className={home ? "home" : "inner"}>
      <div aria-hidden="true" className="forest">
        <div className="landscape" />
        <Leaves />
      </div>
      <ScrollRestoration />
      <Header
        dark={dark}
        toggle={() => {
          const theme = dark ? "light" : "dark";
          const root = document.documentElement;

          root.dataset.theme = theme;
          document.querySelector<HTMLMetaElement>(
            "#theme-color-meta",
          )!.content = getComputedStyle(root)
            .getPropertyValue("--paper")
            .trim();
          localStorage.setItem("theme", theme);
          setDark(!dark);
        }}
      />
      <main>
        <Routes>
          <Route
            element={
              <>
                <Hero />
                <Projects home />
                <Blog home />
              </>
            }
            path="/"
          />
          <Route element={<AboutPage />} path="/about" />
          <Route element={<Projects />} path="/projects" />
          <Route element={<Blog />} path="/blog" />
          <Route element={<Post />} path="/blog/:id" />
          <Route
            element={<Link to="/">Page not found. Go home →</Link>}
            path="*"
          />
        </Routes>
      </main>

      <footer className="wrap">
        © 2026 Chris Ray. All rights reserved.
        <div>
          <a download="Chris_Ray_Resume.pdf" href="/Chris_Ray_Resume.pdf">
            Resume
          </a>
          <a href={siteConfig.links.github}>GitHub</a>
          <a href={siteConfig.links.linkedin}>LinkedIn</a>
        </div>
      </footer>
    </div>
  );
}
