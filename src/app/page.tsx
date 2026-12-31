import { APK, MAIN, apps, contacts } from "../lib/data";
import { Links } from "../lib/ui";

export const metadata = { alternates: { canonical: "/" } };

export default function Home() {
  return (
    <>
      <div className="hero">
        <h1>CDR Writing App</h1>
        <p className="lead">Prepare your Competency Demonstration Report for an Engineers Australia skills assessment, with help from the team in North Sydney.</p>
        <a href={APK}>Install (APK)</a>
        <a href={`${MAIN}#download`}>Download</a>
        <a href="https://apkpure.com/p/org.cdrwritersaustralia.app">Visit on APKPure</a>
      </div>
      <h2>Where your CDR stands, and how we help</h2>
      <ul className="rows">
        <li><strong>Starting fresh:</strong> CDR writing, including career episodes, summary statement and CPD record.</li>
        <li><strong>Already drafted:</strong> a CDR audit before you submit.</li>
        <li><strong>Rejected:</strong> rejected CDR optimisation.</li>
        <li><strong>Ready to lodge:</strong> help with the Engineers Australia portal, evidence and migration consultancy.</li>
      </ul>
      <h2>Get the app</h2>
      <Links links={apps} />
      <h2>Talk to us</h2>
      <Links links={contacts} />
    </>
  );
}
