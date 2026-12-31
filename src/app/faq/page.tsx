import { faqs } from "../../lib/data";

export const metadata = { title: "FAQ", description: "Answers about CDR reports, our services and the app.", alternates: { canonical: "/faq/" } };

export default function Faq() {
  return (
    <>
      <h1>Questions engineers ask</h1>
      {faqs.map(([q, a]) => (
        <details key={q}><summary>{q}</summary><p>{a}</p></details>
      ))}
    </>
  );
}
