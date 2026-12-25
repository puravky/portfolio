import Image from "next/image";
import Link from "next/link";
import { writings } from "@/writings";

export function WritingsList() {
  return (
    <ul className="writings-list" aria-label="Writings">
      {writings.map(({ slug, title, description, image }) => (
        <li key={slug}>
          <Link className="writing-row" href={`/writings/${slug}`}>
            <div className="writing-thumbnail">
              <Image src={image} alt="" fill sizes="(max-width: 540px) 100px, 180px" />
            </div>
            <div>
              <h2>{title}</h2>
              <p>{description}</p>
            </div>
          </Link>
        </li>
      ))}
    </ul>
  );
}
