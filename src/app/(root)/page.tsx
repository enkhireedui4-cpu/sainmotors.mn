import { localePath } from "@/lib/i18n";

export default function RootPage() {
  const mn = localePath("mn");
  const en = localePath("en");
  return (
    <>
      <meta httpEquiv="refresh" content={`0; url=${en}`} />
      <p style={{ fontFamily: "Arial, sans-serif", padding: "2rem" }}>
        <a href={mn}>Sain Motors — Монгол</a> · <a href={en}>English</a>
      </p>
    </>
  );
}
