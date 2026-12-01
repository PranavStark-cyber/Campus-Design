import Link from "next/link";
import { ArrowRight, CalendarDays, Clock, DoorOpen, GraduationCap, Handshake, Layers, Lightbulb, MapPin, MessagesSquare, Network, Plus, Users, UsersRound } from "lucide-react";
import { AdmissionsBand } from "@/components/AdmissionsBand";
import { Backdrop } from "@/components/Backdrop";
import { CourseTicker } from "@/components/CourseTicker";
import { Journey } from "@/components/Journey";
import { NewsCard } from "@/components/NewsCard";
import { Photo } from "@/components/Photo";
import { ProgramFinder } from "@/components/ProgramFinder";
import { ProgramTabs } from "@/components/ProgramTabs";
import { ReviewNote } from "@/components/ReviewNote";
import { Spotlight } from "@/components/Spotlight";
import { SubjectPanels } from "@/components/SubjectPanels";
import { events, faqs, formatDate, institution, programListings, programs, testimonials } from "@/lib/content";
import { eventEntries, newsEntries } from "@/lib/entries";
import { withImages } from "@/lib/media";
import { pageMeta } from "@/lib/seo";
import { canShow } from "@/lib/site";
import { levelName, levels, schools } from "@/lib/taxonomy";

export const metadata = {
  ...pageMeta("Nova 782 Campus | Higher education in Meridian City", "Find business, IT and English teaching courses in Meridian City by what you have already completed. OTHM diplomas, Higher Diplomas and degrees.", "/"),
  title: { absolute: "Nova 782 Campus | Higher education in Meridian City" },
};

const featured = [
  "bachelor-business-administration", "bachelor-computer-science-network-cybersecurity", "bachelor-education-tesl",
  "othm-level-3-diploma-business-management", "othm-level-4-diploma-information-technology", "higher-diploma-education-tesl",
];
const entryByLevel = {
  othm: "Level 3: age 16 or over. Level 4 (usually 18+): a relevant Level 3 diploma, two A/L passes, or management experience if over 21. Level 5: age 18+ with a relevant Level 4 diploma. English evidence may be needed.",
  "higher-diploma": "Three A/L passes, or O/Levels followed by a foundation course.",
  bachelor: "Three A/L passes, or O/Levels followed by a foundation program.",
};
const commitmentIcons: Record<string, typeof Users> = {
  "Wide, equitable access": DoorOpen, "University collaboration": Network, "Experienced teaching": Users,
  "Student culture": UsersRound, "Research and enterprise": Lightbulb, "Towards work": Handshake,
};
const quickQuestions = ["ol", "intakes", "mode", "fees", "progression"];
const month = new Intl.DateTimeFormat("en-GB", { month: "short", timeZone: "UTC" });

export default function Home() {
  const list = withImages(programListings());
  const commitments = [
    ...institution.commitments.filter((c) => c.title !== "University collaboration" || canShow("partners")),
    { title: "Towards work", text: "Guidance and a work placement program to help students prepare for employment." },
  ];
  // Only facts that appear on the official website or follow from the course list. No rankings or student numbers.
  const facts = [
    { icon: GraduationCap, value: `${programs.length} programs`, label: `Listed across ${schools.length} subject areas` },
    { icon: Layers, value: `${levels.length} levels`, label: "OTHM, Higher Diploma, degree" },
    { icon: CalendarDays, value: "3 intakes", label: "January, May and September" },
    { icon: Clock, value: "Weekends", label: "Weekend and full-time study" },
  ];
  const updates = [...newsEntries().slice(0, 2), ...eventEntries().slice(0, 1)];

  return (
    <>
      <section aria-labelledby="hero-title" className="on-dark relative isolate overflow-hidden bg-navy text-white">
        <Backdrop slot="home-hero" art="group" priority opening="tiles"
          frame="inset-x-0 bottom-0 h-[22rem] sm:h-[27rem] lg:inset-y-0 lg:left-auto lg:h-auto lg:w-[62%]" focus="object-[96%_50%] lg:object-[100%_40%]"
          shade="bg-linear-to-b from-navy via-navy/10 via-35% to-transparent lg:bg-linear-to-r lg:via-navy/65 lg:via-18% lg:to-transparent lg:to-40%"
          cornerClass="bottom-9 right-3 lg:bottom-16"
          artClass="inset-x-4 bottom-8 h-64 w-[calc(100%-2rem)] sm:h-80 lg:bottom-14 lg:left-auto lg:right-4 lg:h-[calc(100%-4.5rem)] lg:w-[48%]" />
        <div className="wrap">
          <div className="pb-[19rem] pt-12 sm:pb-[23rem] lg:flex lg:min-h-[38rem] lg:w-[52%] lg:flex-col lg:justify-center lg:pb-28 lg:pt-16">
            <p className="enter eyebrow !text-blush">Higher education in Meridian City</p>
            <h1 id="hero-title" className="enter-title !text-[clamp(2.4rem,1.2rem+4.8vw,4.3rem)] !font-extrabold">
              Build your future{" "}
              <span className="relative isolate inline-block whitespace-nowrap px-3">
                <span aria-hidden className="wipe absolute inset-y-1 left-0 right-0 -z-10 -skew-x-12 bg-accent" />
                in Meridian City
              </span>
            </h1>
            <p className="enter lede mt-6 text-white/90 [--delay:.15s]">Study business, information technology or English teaching at Nova 782 Campus, from OTHM diplomas to bachelor’s degrees.</p>
            <div className="enter mt-8 flex flex-wrap gap-3 [--delay:.3s]">
              <Link href="/programs" className="btn btn-accent">Explore programs<ArrowRight aria-hidden size={18} /></Link>
              <Link href="/contact?type=application" className="btn btn-line">Apply now</Link>
            </div>
          </div>
        </div>
      </section>

      <div className="enter wrap relative z-10 -mt-6 [--delay:.45s] lg:-mt-14">
        <ul aria-label="At a glance" className="card grid grid-cols-2 gap-px !bg-line shadow-lg lg:grid-cols-4">
          {facts.map(({ icon: Icon, value, label }, n) => (
            <li key={value} className="flex flex-col gap-3 bg-white p-4 sm:flex-row sm:items-center sm:p-6">
              <span aria-hidden style={{ "--delay": `${n * 0.12}s` } as React.CSSProperties} className="flip-now grid h-12 w-12 shrink-0 place-items-center rounded-lg bg-mist text-accent"><Icon size={24} /></span>
              <p className="leading-snug"><strong className="block font-display text-[1.2rem] text-brand">{value}</strong><span className="text-[0.95rem] text-muted">{label}</span></p>
            </li>
          ))}
        </ul>
        <ReviewNote className="mt-3">Intakes and weekend study come from the current website. Confirm they apply this year.</ReviewNote>
      </div>

      <CourseTicker courses={list.map(({ slug, title }) => ({ slug, title }))} />

      <section aria-labelledby="subjects" className="section">
        <div className="wrap">
          <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
            <div data-reveal>
              <p className="eyebrow">Our programs</p>
              <h2 id="subjects">Explore our academic programs</h2>
              <p className="lede mt-4">Choose from business, technology and English teaching. Each course page sets out its duration, entry requirements and intakes.</p>
              <p className="mt-7"><Link href="/programs" className="btn btn-accent">Search all programs<ArrowRight aria-hidden size={18} /></Link></p>
            </div>
            <div className="relative isolate hidden pb-3 pr-8 sm:block">
              <span aria-hidden className="absolute bottom-0 right-5 -z-10 h-2/3 w-1/3 -skew-x-12 rounded bg-accent" />
              <Photo unveil slot="home-programs" art="trio" aspect="aspect-[16/10]" className="rounded-xl" sizes="(min-width: 1024px) 50vw, 100vw" />
            </div>
          </div>
          <div className="mt-12"><SubjectPanels programs={list} /></div>
          <div data-reveal className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-4 rounded-2xl border border-line bg-mist p-5 sm:p-6">
            <span aria-hidden className="grid h-12 w-12 shrink-0 place-items-center rounded-lg bg-brand text-white"><MessagesSquare size={24} /></span>
            <div className="min-w-[14rem] flex-1">
              <h3>Not sure where to start?</h3>
              <p className="text-[0.98rem] text-muted">Tell admissions what you have completed and what interests you.</p>
            </div>
            <Link href="/contact" className="btn btn-solid">Ask admissions<ArrowRight aria-hidden size={18} /></Link>
          </div>
        </div>
      </section>

      <section aria-labelledby="intro" className="on-dark grid bg-brand text-white lg:grid-cols-[1.15fr_1fr]">
        <Photo unveil slot="home-intro" art="row" aspect="aspect-[4/3] md:aspect-[21/9] lg:aspect-auto" className="lg:min-h-[32rem]" sizes="(min-width: 1024px) 50vw, 100vw" />
        <div className="px-[clamp(1rem,4vw,4rem)] py-14 lg:py-20">
          <div data-reveal className="max-w-xl">
            <p className="eyebrow !text-blush">About Nova 782 Campus</p>
            <h2 id="intro">A campus that grew with Meridian City’s need to study further</h2>
            {institution.history.map((p) => <p key={p} className="mt-4 text-white/90">{p}</p>)}
            <blockquote className="mt-6 border-l-4 border-white/60 pl-4 font-display text-[1.15rem] font-semibold leading-snug">“{institution.mission}.”<footer className="mt-1 font-sans text-[0.95rem] font-normal text-white/80">Our mission</footer></blockquote>
            <p className="mt-6 flex items-start gap-2 text-white/90"><MapPin aria-hidden size={20} className="mt-1 shrink-0" />{institution.address.street}, {institution.address.city}</p>
            <p className="mt-7"><Link href="/about" className="btn bg-white text-brand hover:bg-mist">More about us<ArrowRight aria-hidden size={18} /></Link></p>
          </div>
        </div>
      </section>

      <section aria-labelledby="path" className="section bg-mist">
        <div className="wrap">
          <div className="grid items-start gap-10 lg:grid-cols-[1fr_1.05fr] lg:gap-16">
            <div data-reveal className="lg:pt-6">
              <p className="eyebrow">Course finder</p>
              <h2 id="path">Find the right course for you</h2>
              <p className="lede mt-4">Start from what you have already completed. The finder shows the courses that list it as an entry route.</p>
            </div>
            <ProgramFinder programs={list} />
          </div>
          <div className="mt-14"><ProgramTabs programs={list} featured={featured} /></div>
        </div>
      </section>

      <section aria-labelledby="journey" className="section overflow-hidden">
        <div className="wrap">
          <div data-reveal className="flex flex-wrap items-end justify-between gap-5">
            <div><p className="eyebrow">Admissions</p><h2 id="journey">Your route to enrolment</h2></div>
            <Link href="/admissions" className="link font-semibold">Entry requirements and intakes</Link>
          </div>
          <ReviewNote className="mt-5">Nova 782 Campus does not publish its admissions process. These six steps are a proposal; please correct them.</ReviewNote>
          <Journey />
        </div>
      </section>

      <section aria-labelledby="why" className="slant-top on-dark section bg-navy text-white">
        <div className="wrap">
          <p className="eyebrow !text-blush">Our commitments</p>
          <h2 id="why">Why Nova 782 Campus</h2>
          <Spotlight className="mosaic mt-10">
            <div data-reveal="zoom" className="mosaic-picture overflow-hidden rounded-2xl">
              <Photo slot="home-why" art="row" aspect="" className="h-full min-h-64" sizes="(min-width: 1024px) 40rem, 100vw" />
            </div>
            <dl className="contents">
              {commitments.map((c, n) => {
                const Icon = commitmentIcons[c.title] ?? GraduationCap;
                return (
                  <div key={c.title} data-reveal="zoom" style={{ "--delay": `${(n % 4) * 0.09}s` } as React.CSSProperties}
                    className={`spot rounded-2xl p-6 ${n === 0 ? "bg-accent" : n === 3 ? "bg-brand" : "bg-white/[0.07]"} ${n < 4 ? "" : commitments.length - 4 === 1 ? "mosaic-full" : "mosaic-half"}`}>
                    <dt className="font-display text-[1.15rem] font-bold">
                      <span aria-hidden className={`tile-flip mb-4 grid h-[3.25rem] w-[3.25rem] place-items-center rounded-lg ${n === 0 ? "bg-white text-accent" : "bg-accent"}`}><Icon size={24} /></span>
                      {c.title}
                    </dt>
                    <dd className="mt-2 text-white/90">{c.text}</dd>
                  </div>
                );
              })}
            </dl>
          </Spotlight>
        </div>
      </section>

      <section aria-labelledby="campus" className="section">
        <div className="wrap grid items-center gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
          <div>
            <p className="eyebrow">Campus life</p>
            <h2 id="campus">Events and celebrations</h2>
            <p className="mt-3 max-w-xl text-muted">Orientation, convocation and the festivals of the year.</p>
            <ol className="mt-6 space-y-3">
              {events.slice(0, 4).map((e, n) => {
                const full = e.date && e.date.length === 10 ? new Date(`${e.date}T00:00:00Z`) : null;
                return (
                  <li key={e.id} data-reveal style={{ "--delay": `${n * 0.08}s` } as React.CSSProperties} className="flex items-center gap-4 rounded-xl border border-line p-3">
                    <span aria-hidden className="tile-flip grid h-16 w-16 shrink-0 place-content-center rounded-lg bg-accent text-center font-display font-bold leading-none text-white">
                      {full ? <><span className="text-xl">{full.getUTCDate()}</span><span className="mt-1 text-[0.75rem] uppercase">{month.format(full)}</span></> : <span className="text-[1.05rem]">{e.date}</span>}
                    </span>
                    <div><h3 className="!text-[1.05rem]">{e.title}</h3><p className="text-[0.95rem] text-muted"><time dateTime={e.date ?? undefined}>{formatDate(e.date)}</time> · {e.category}</p></div>
                  </li>
                );
              })}
            </ol>
            <p className="mt-7"><Link href="/campus-life" className="btn btn-solid">See campus life<ArrowRight aria-hidden size={18} /></Link></p>
          </div>
          <div><Photo unveil slot="campus-life" art="group" aspect="aspect-[4/3]" className="rounded-xl" sizes="(min-width: 1024px) 50vw, 100vw" /></div>
        </div>
      </section>

      <section aria-labelledby="pathways" className="section bg-mist">
        <div className="wrap">
          <p className="eyebrow">Qualifications</p>
          <h2 id="pathways">Levels of study</h2>
          <p className="lede mt-3">Each level has its own entry requirements. Finishing one does not automatically admit you to the next.</p>
          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {levels.map((l, n) => (
              <div key={l.id} data-reveal style={{ "--delay": `${n * 0.09}s` } as React.CSSProperties} className="card flex flex-col border-t-[5px] !border-t-brand p-6">
                <h3>{levelName(l.id)}</h3>
                <p className="mt-3 text-muted">{entryByLevel[l.id]}</p>
                <p className="mt-auto pt-4"><Link href={`/programs?level=${l.id}`} className="link font-semibold">{list.filter((p) => p.level === l.id).length} courses at this level</Link></p>
              </div>
            ))}
          </div>
          <ReviewNote className="mt-8">Confirm any approved progression routes (for example OTHM to degree top-up). None is published on this site.</ReviewNote>
        </div>
      </section>

      <section aria-labelledby="news" className="section">
        <div className="wrap">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div><p className="eyebrow">Latest news</p><h2 id="news">News and updates</h2></div>
            <Link href="/news" className="link font-semibold">All news and events</Link>
          </div>
          <ul className="mt-9 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {updates.map((e, i) => <li key={e.id} data-reveal style={{ "--delay": `${i * 0.09}s` } as React.CSSProperties}><NewsCard entry={e} /></li>)}
          </ul>
          <ReviewNote className="mt-8">The newest announcements with real text on the current website date from 2021 (a 2025 entry is empty). Please send recent news.</ReviewNote>
        </div>
      </section>

      <section className="section bg-mist">
        <div className="wrap grid items-start gap-12 lg:grid-cols-[1.35fr_1fr] lg:gap-16">
          <div>
            <p className="eyebrow">Quick answers</p>
            <h2 id="answers">Questions students ask</h2>
            <div className="mt-8 space-y-3">
              {faqs.filter((f) => quickQuestions.includes(f.id)).map((f, n) => (
                <details key={f.id} name="home-faq" data-reveal="left" style={{ "--delay": `${n * 0.07}s` } as React.CSSProperties} className="answer rounded-xl border border-line bg-white">
                  <summary className="flex cursor-pointer items-center justify-between gap-4 p-4 font-display text-[1.05rem] font-bold sm:px-5">
                    {f.question}<span aria-hidden className="answer-mark grid h-9 w-9 shrink-0 -skew-x-12 place-items-center rounded bg-accent text-white"><Plus size={18} /></span>
                  </summary>
                  <p className="px-4 pb-5 text-muted sm:px-5">{f.answer}</p>
                </details>
              ))}
            </div>
            <p className="mt-6"><Link href="/faq" className="link font-semibold">All questions and answers</Link></p>
          </div>
          <div data-reveal className="card on-dark !border-brand !bg-brand p-7 text-white sm:p-9">
            <p className="eyebrow !text-blush">Student voices</p>
            <h2 id="stories">Student stories</h2>
            {testimonials.length ? (
              <div className="mt-6 space-y-6">
                {testimonials.slice(0, 2).map((t) => (
                  <figure key={t.id}><blockquote>“{t.testimonial}”</blockquote><figcaption className="mt-3"><strong className="block">{t.studentName}</strong><span className="text-white/85">{t.program}</span></figcaption></figure>
                ))}
              </div>
            ) : (
              <>
                <p className="mt-4 text-white/90">We publish student stories only with the student’s permission. Do you study or have you studied at Nova 782 Campus?</p>
                <p className="mt-6"><Link href="/student-stories" className="btn bg-white text-brand hover:bg-mist">Share your story<ArrowRight aria-hidden size={18} /></Link></p>
              </>
            )}
          </div>
        </div>
      </section>

      <AdmissionsBand />
    </>
  );
}
