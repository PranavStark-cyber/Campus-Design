import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { ReviewNote } from "@/components/ReviewNote";
import { institution } from "@/lib/content";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("Privacy information", "How this website handles the details you send to Nova 782 Campus.", "/privacy");

export default function Privacy() {
  return (
    <>
      <PageHeader title="Privacy information" crumbs={[["Privacy", "/privacy"]]} />
      <div className="wrap section">
        <div className="max-w-2xl">
          <ReviewNote className="mb-8">This is a factual draft of how the website behaves, not a legal policy. Have it reviewed against Exampleland’s Personal Data Protection Act and add the retention period and responsible officer.</ReviewNote>
          <h2 className="!text-3xl">What the enquiry form collects</h2>
          <p className="mt-3">Your name, email address, optional telephone number, program of interest and message. The details are sent to Nova 782 Campus so that it can reply. This website does not store them in its own database.</p>
          <h2 className="mt-9 !text-3xl">Cookies and tracking</h2>
          <p className="mt-3">This website sets no advertising or analytics cookies. To limit misuse of the form, the server briefly holds the connection’s network address in memory. The hosting provider may keep standard server logs.</p>
          <h2 className="mt-9 !text-3xl">Third parties</h2>
          <p className="mt-3">The Google map loads only if you choose “Show map”; Google then receives information about your visit. Links to social networks and partner websites are governed by their own policies. Enquiries pass through the email or messaging service the campus uses.</p>
          <h2 className="mt-9 !text-3xl">Your choices</h2>
          <p className="mt-3">To ask what is held about you, or to have it corrected or deleted, write to <a className="link" href={`mailto:${institution.email}`}>{institution.email}</a> or use the <Link href="/contact" className="link">contact page</Link>.</p>
        </div>
      </div>
    </>
  );
}
