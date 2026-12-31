import type { Group, Link } from "./data";
export function Links({ links }: { links: Link[] }) {
  return (
    <ul className="rows">
      {links.map(([label, url]) => (
        <li key={label}><a href={url} rel="noopener">{label}</a></li>
      ))}
    </ul>
  );
}
export function Page({ title, intro, groups }: { title: string; intro: string; groups: Group[] }) {
  return (
    <>
      <h1>{title}</h1>
      <p className="lead">{intro}</p>
      {groups.map((g) => (
        <section key={g.title}><h2>{g.title}</h2><Links links={g.links} /></section>
      ))}
    </>
  );
}
