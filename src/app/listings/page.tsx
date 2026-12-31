import { listings } from "../../lib/data";
import { Page } from "../../lib/ui";

export const metadata = { title: "Listings and reviews", description: "Reviews, directory entries, press, presentations and guides about CDR Writers Australia.", alternates: { canonical: "/listings/" } };

export default function P() {
  return <Page title="Listings and reviews" intro="Reviews, directory entries, press, presentations and guides about CDR Writers Australia." groups={listings} />;
}
