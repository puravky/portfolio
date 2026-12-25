import Image from "next/image";
import { useState } from "react";
import { ArrowUpRight, LayoutGrid, List } from "lucide-react";
import projects from "@/projects.json";
import { BrandIcon } from "./brand-icon";
import styles from "./works-panel.module.css";

const views = [
  { name: "Gallery", icon: LayoutGrid },
  { name: "List", icon: List },
] as const;

type Project = (typeof projects)[number];

function ProjectLinks({ project }: { project: Project }) {
  const { name, demo, repository } = project;
  return (
    <div className={styles.links}>
      {demo && (
        <a href={demo} target="_blank" rel="noopener noreferrer" aria-label={name + " live link"}>
          Live Link <ArrowUpRight size={15} aria-hidden="true" />
        </a>
      )}
      {repository && (
        <a href={repository} target="_blank" rel="noopener noreferrer" aria-label={name + " repository on GitHub"}>
          <BrandIcon name="github" /> Repository
        </a>
      )}
      {!demo && !repository && <span className={styles.pending}>Coming soon</span>}
    </div>
  );
}

export function WorksPanel() {
  const [view, setView] = useState<(typeof views)[number]["name"]>("Gallery");

  return (
    <>
      <header className={styles.toolbar}>
        <h1>Selected work <sup>{String(projects.length).padStart(2, "0")}</sup></h1>
        <div role="group" aria-label="Project layout" className={styles.switcher}>
          {views.map(({ name, icon: Icon }) => (
            <button key={name} type="button" aria-label={name + " view"} title={name + " view"}
              aria-pressed={view === name} onClick={() => setView(name)}>
              <Icon size={16} aria-hidden="true" />
            </button>
          ))}
        </div>
      </header>
      <ul className={view === "Gallery" ? styles.gallery : styles.list}>
        {projects.map(project => (
          <li className={styles.project} key={project.name}>
            {view === "Gallery" && (
              <div className={styles.cover}>
                <Image src={project.cover} alt="" fill sizes="(max-width: 600px) 92vw, (max-width: 766px) 46vw, 340px" />
              </div>
            )}
            <h2>{project.name}</h2>
            <p className={styles.description}>{project.description}</p>
            <p className={styles.tools}>{project.technologies.join("  ·  ")}</p>
            <ProjectLinks project={project} />
          </li>
        ))}
      </ul>
    </>
  );
}
