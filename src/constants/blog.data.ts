type Tags = "oab-1-fase" | "oab-2-fase";

const blogTags: Record<Tags, number> = {
  "oab-1-fase": 1307,
  "oab-2-fase": 460,
} as const;

type BlogTags = keyof typeof blogTags;

const blogByUrl: Record<string, Tags> = {
  "cursos-oab-1fase": "oab-1-fase",
  "cursos-oab-2fase": "oab-2-fase",
} as const;

export { blogTags, blogByUrl, type BlogTags };
