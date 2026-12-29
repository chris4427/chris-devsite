import { Link, useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import {
  ArrowRight,
  ArrowUpRight,
  Database,
  Network,
  Store,
  ArrowLeft,
} from "lucide-react";

import fallback from "@/api/content.json";
import { getAllProjects, getAllPosts, getPostById } from "@/api/content";

const date = (value: string) =>
  new Date(value).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });

function Heading({
  home,
  title,
  href,
  label,
}: {
  home: boolean;
  title: string;
  href: string;
  label: string;
}) {
  return (
    <div className="heading">
      {home ? (
        <>
          <h2>{title}</h2>
          <Link to={href}>
            {label}
            <ArrowRight />
          </Link>
        </>
      ) : (
        <h1>{title}</h1>
      )}
    </div>
  );
}

export function Projects({ home = false }) {
  const { data, isError } = useQuery({
    queryKey: ["projects"],
    queryFn: getAllProjects,
    placeholderData: fallback.projects,
  });

  return (
    <section className="wrap listing" id="projects">
      <Heading
        home={home}
        href="/projects"
        label="All projects"
        title={home ? "Selected projects" : "Projects"}
      />
      <div className="grid">
        {data
          ? data.slice(0, home ? 3 : undefined).map((project, i) => {
              const Icon = [Network, Database, Store][i % 3];

              return (
                <article key={project.id} data-project={i % 3}>
                  <Icon className="symbol" />
                  <h3>
                    <a href={project.github} rel="noreferrer" target="_blank">
                      {project.title}
                      <ArrowUpRight />
                    </a>
                  </h3>
                  <p>{project.description}</p>
                  <div className="tags">
                    {project.languages.split(",").map((lang) => (
                      <span key={lang}>{lang.trim()}</span>
                    ))}
                  </div>
                  {project.demo && project.demo !== "n/a" && (
                    <a className="demo" href={project.demo}>
                      Live demo ↗
                    </a>
                  )}
                </article>
              );
            })
          : isError
            ? "Could not load projects."
            : "Loading projects…"}
      </div>
    </section>
  );
}

export function Blog({ home = false }) {
  const { data, isError } = useQuery({
    queryKey: ["posts"],
    queryFn: getAllPosts,
    placeholderData: fallback.posts,
  });

  return (
    <section className="wrap listing">
      <Heading
        home={home}
        href="/blog"
        label="All posts"
        title={home ? "Latest writing" : "Blog"}
      />
      {data
        ? data.slice(0, home ? 3 : undefined).map((post) => (
            <Link key={post.id} className="post" to={"/blog/" + post.id}>
              <div>
                <time>{date(post.date)}</time>
                <h3>{post.title}</h3>
                <p>{post.excerpt}</p>
              </div>
              <ArrowRight />
            </Link>
          ))
        : isError
          ? "Could not load posts."
          : "Loading posts…"}
    </section>
  );
}

export function Post() {
  const id = Number(useParams().id);
  const { data, isLoading } = useQuery({
    queryKey: ["post", id],
    queryFn: async () => (await getPostById(id)) ?? null,
    retry: false,
    placeholderData: fallback.posts.find((post) => post.id === id),
  });

  return (
    <article className="story">
      <Link to="/blog">
        <ArrowLeft />
        Blog
      </Link>
      {data ? (
        <>
          <h1>{data.title}</h1>
          <time>{date(data.date)}</time>

          <div dangerouslySetInnerHTML={{ __html: data.content }} />
        </>
      ) : (
        <p>{isLoading ? "Loading…" : "Post unavailable."}</p>
      )}
    </article>
  );
}
