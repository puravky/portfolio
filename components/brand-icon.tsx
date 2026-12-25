/* SVGL-hosted brand marks: https://svgl.app/ */
/* eslint-disable @next/next/no-img-element */

const reactLogo = { light: "https://svgl.app/library/react_light.svg", dark: "https://svgl.app/library/react_dark.svg" };

const routes = {
  github: { light: "https://svgl.app/library/github_light.svg", dark: "https://svgl.app/library/github_dark.svg" },
  linkedin: { light: "https://svgl.app/library/linkedin.svg" },
  x: { light: "https://svgl.app/library/x.svg", dark: "https://svgl.app/library/x_dark.svg" },
  nextjs: { light: "https://svgl.app/library/nextjs_icon_dark.svg" },
  react: reactLogo,
  reactnative: reactLogo,
  mongodb: { light: "https://svgl.app/library/mongodb-icon-light.svg", dark: "https://svgl.app/library/mongodb-icon-dark.svg" },
  cloudflare: { light: "https://svgl.app/library/cloudflare.svg" },
  langgraph: { light: "/langgraph.svg" }, // Simple Icons, https://cdn.simpleicons.org/langgraph
  typescript: { light: "https://svgl.app/library/typescript.svg" },
  fastapi: { light: "https://svgl.app/library/fastapi.svg" },
  supabase: { light: "https://svgl.app/library/supabase.svg" },
  nodejs: { light: "https://svgl.app/library/nodejs.svg" },
  express: { light: "https://svgl.app/library/expressjs.svg", dark: "https://svgl.app/library/expressjs_dark.svg" },
  langchain: { light: "https://svgl.app/library/langchain-logo.svg" },
  huggingface: { light: "https://svgl.app/library/hugging_face.svg" },
  docker: { light: "https://svgl.app/library/docker.svg" },
} satisfies Record<string, { light: string; dark?: string }>;

export type BrandName = keyof typeof routes;

export function BrandIcon({ name, label }: { name: BrandName; label?: string }) {
  const route: { light: string; dark?: string } = routes[name];
  return (
    <span className="brand-icon" aria-label={label} title={label} aria-hidden={label ? undefined : true}>
      <img className="brand-light" src={route.light} alt="" aria-hidden="true" />
      {route.dark && <img className="brand-dark" src={route.dark} alt="" aria-hidden="true" />}
    </span>
  );
}
