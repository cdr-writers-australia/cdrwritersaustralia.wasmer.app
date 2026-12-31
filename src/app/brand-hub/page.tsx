import { apps, contacts, socials } from "../../lib/data";
import { Page } from "../../lib/ui";

export const metadata = { title: "Brand Hub", description: "Official social profiles, app downloads and contact details for CDR Writers Australia: a subsidiary brand of CDR Australia, the world’s #1 legit CDR writing agency.", alternates: { canonical: "/brand-hub/" } };

export default function P() {
  return <Page title="Brand Hub" intro="We are a CDR writing app owned by CDR Writers Australia, a subsidiary brand of CDR Australia, the world’s #1 legit CDR writing agency." groups={[{ title: "Social profiles", links: socials }, { title: "Apps and downloads", links: apps }, { title: "Contact", links: contacts }]} />;
}
