import type { BlogPost, Project } from "@/types/types";

import fallback from "./content.json";

const api = import.meta.env.VITE_API_URL;

async function read<T>(path: string, snapshot: T): Promise<T> {
  if (api === undefined) return snapshot;
  try {
    const response = await fetch(`${api}/api/${path}`, {
      signal: AbortSignal.timeout(6000),
    });

    if (response.status === 404) throw new RangeError("Not found");
    if (response.ok) return await response.json();
  } catch (error) {
    if (error instanceof RangeError) throw error;
  }

  return snapshot;
}

export const getAllProjects = () =>
  read<Project[]>("projects", fallback.projects);
export const getAllPosts = () => read<BlogPost[]>("posts", fallback.posts);
export const getPostById = (id: number) =>
  read<BlogPost | undefined>(
    `posts/${id}`,
    fallback.posts.find((post) => post.id === id),
  );
