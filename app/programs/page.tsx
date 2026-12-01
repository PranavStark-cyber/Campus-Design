import { Suspense } from "react";
import { AdmissionsBand } from "@/components/AdmissionsBand";
import { PageHeader } from "@/components/PageHeader";
import { ProgramExplorer } from "@/components/ProgramExplorer";
import { ProgramRows } from "@/components/ProgramRows";
import { programListings } from "@/lib/content";
import { withImages } from "@/lib/media";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("Courses in Meridian City: diploma and degree programs", "Search Nova 782 Campus business management, IT and English teaching (TESL) courses in Meridian City by subject, qualification and entry requirement.", "/programs");

export default function Programs() {
  const list = withImages(programListings());
  return (
    <>
      <PageHeader title="Find your program" intro="Search by subject, or choose what you have completed to see the courses that list it as an entry route." crumbs={[["Programs", "/programs"]]} />
      {/* The fallback is the complete list, so it is present in the server-rendered HTML. */}
      <Suspense fallback={<div className="wrap section"><ProgramRows items={list} heading="h3" /></div>}>
        <ProgramExplorer programs={list} />
      </Suspense>
      <AdmissionsBand />
    </>
  );
}
