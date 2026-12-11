/** Renders structured data. Only first-party, build-time objects are ever passed in. */
export function JsonLd({ data }: { data: object }) {
  // Escaping "<" guarantees the JSON can never terminate the script element early.
  const json = JSON.stringify(data).replace(/</g, "\\u003c");
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}
