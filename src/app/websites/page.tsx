import { websites } from "../../lib/data";
import { Page } from "../../lib/ui";

export const metadata = { title: "Official websites", description: "Every website that belongs to CDR Writers Australia, its parent brand and sister companies.", alternates: { canonical: "/websites/" } };

export default function P() {
  return <Page title="Official websites" intro="Every website that belongs to CDR Writers Australia, its parent brand and sister companies." groups={websites} />;
}
