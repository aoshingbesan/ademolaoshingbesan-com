import Link from "next/link";

import { Characters } from "@/components/site/characters";
import { NameBlock, SideBody, SideCard } from "@/components/site/identity";
import { site } from "@/lib/site-data";

// Fallback for any route without its own identity column (e.g. a 404).
export default function AsideDefault() {
  return (
    <SideBody>
      <NameBlock title={site.name} subtitle="Product Designer & Design Engineer" />
      <Characters mode="watch" />
      <SideCard>
        <p className="text-[15px] leading-6 text-muted">
          Lost? Head back to the <Link href="/" className="mono-link">work</Link> or read{" "}
          <Link href="/about" className="mono-link">about me</Link>.
        </p>
      </SideCard>
    </SideBody>
  );
}
