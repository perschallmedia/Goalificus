import Image from "next/image";
import { site } from "@/lib/site";
import { TryButton, BuyLink } from "@/components/Buttons";
import { Pricing, Reasons, Compare, Faq, FinalCta } from "@/components/Sections";
import { Download } from "@/components/Download";

const features = [
  {
    eyebrow: "Vision and Eras", title: "Plan years ahead, one Era at a time", img: "vision-tab", w: 1417, h: 920,
    text: "Divide your future into up to five Eras, such as Get Grounded, Build Momentum and Freedom and Balance. Each Era holds its Goals and a milestone that marks when you have arrived.",
    alt: "The Vision tab showing an Era with Goals grouped by Mind, Body and Life",
    points: ["Up to 5 Eras with milestones", "Goals grouped by Mind, Body and Life", "Import a ready-made roadmap to start fast"],
  },
  {
    eyebrow: "Agenda", title: "Scheduling that fits real life", img: "agenda-calendar", w: 1457, h: 447,
    text: "A calendar and three-day Agenda show what is due, while flexible Tasks wait in Unscheduled Tasks until their week, month or quarter.",
    alt: "The calendar beside a three-day Agenda of Tasks and bills",
    points: ["Repeats like \u201cEvery Mon, Wed & Fri\u201d or \u201cSecond Tuesday\u201d", "Seasonal Tasks, such as April through October", "Specific day, general time or flexible windows"],
  },
  {
    eyebrow: "Household Budget", title: "A Budget that reminds you", img: "budget", w: 1416, h: 1335,
    text: "Track paychecks, bills, credit cards and bank balances for everyone in your household. Every bill becomes a reminder in your Agenda automatically.",
    alt: "The Budget tab with income, expenses, savings and bank balances",
    points: ["Twice-a-month, weekly and seasonal bills", "Set-aside amounts for bills every few months", "Totals by person, with planned savings"],
  },
  {
    eyebrow: "Journal", title: "Reflect, then adjust", img: "journal-tab", w: 2325, h: 1160,
    text: "Daily and Fitness Journals ask what moved you forward and what got in the way. Link each entry to the Goals and Tasks it affects, so your lessons feed back into your plan.",
    alt: "The Journal tab with Daily and Fitness Journal entries and a fitness program picture",
    points: ["Daily Journal and Fitness Journal", "Links to the Goals, Plans and Tasks they affect", "Search every entry by text, month or year"],
  },
];

const views = [
  ["view-flow", "Flow View", "One focused path from Vision to the Task in front of you."],
  ["view-tree", "Tree View", "The big picture in four linked columns."],
  ["view-list", "List View", "Every item in one table to sort, filter and review."],
];

const apps = [
  ["Todoist Pro", "Tasks", "$60"], ["TickTick Premium", "Tasks and habits", "$49.99"],
  ["Notion Plus", "Notes and pages", "$120"], ["YNAB", "Budget", "$109"],
];

export default function Home() {
  return (
    <>
      <header className="hero">
        <div className="wrap">
          <span className="pill">Version 1.0 for Mac, Windows and Linux</span>
          <h1>The planner that knows <span className="grad">why every Task matters</span></h1>
          <p className="what">A complete life-management system that connects your Vision to your daily Tasks.</p>
          <p className="lead">Most to-do apps give you a list. Goalificus gives you a map: your Vision, broken into Eras, Goals, Plans, Phases, Projects and Tasks, all connected to your Agenda, your household Budget and your Journal.</p>
          <div className="ctas"><TryButton /><BuyLink /></div>
          <p className="terms"><b>{site.trialDays}-day free trial, then {site.price} once.</b> No subscription for Local Storage or BYO Cloud.</p>
          <p className="fine">No account, email or credit card needed to try it.</p>
        </div>
        <div className="window">
          <div className="bar"><i style={{ background: "#ff5f57" }} /><i style={{ background: "#febc2e" }} /><i style={{ background: "#28c840" }} /><span>Goalificus: Agenda on an ultrawide display</span></div>
          <Image src="/img/ultrawide.png" alt="Goalificus on an ultrawide display with the Agenda, Flow View and Context Descriptions side by side" width={4771} height={1233} priority sizes="(max-width: 1440px) 100vw, 1360px" />
        </div>
      </header>

      <div className="wrap stats">
        <div><b>6 Levels</b>Vision to Task, all linked</div>
        <div><b>3 Views</b>Flow, Tree and List</div>
        <div><b>4 Apps in 1</b>Planner, Agenda, Budget, Journal</div>
        <div><b>BYO Cloud</b>Google Drive, iCloud Drive or OneDrive</div>
        <div><b>{site.price} Once</b>Never a subscription</div>
      </div>

      <section>
        <div className="wrap">
          <div className="head">
            <div className="eyebrow">The problem</div>
            <h2>Your life is spread across four apps that never talk</h2>
            <p>Your goals sit in a notebook, your tasks in a to-do app, your bills in a budgeting app and your reflections somewhere else. None of them can tell you whether today&apos;s work moves your life forward.</p>
          </div>
          <div className="problem">
            {apps.map(([a, w, c]) => (
              <div className="pc" key={a}><div className="app">{a}</div><div className="what">{w}</div><div className="cost">{c} every year</div></div>
            ))}
          </div>
          <div className="sumline">
            <span>A to-do app plus a budget app:</span><span className="strike">$169 a year</span>
            <span>Goalificus does both, plus more:</span><span className="ours">{site.price} once</span>
          </div>
        </div>
      </section>

      <section id="features">
        <div className="wrap">
          <div className="head">
            <div className="eyebrow">Three ways to look</div>
            <h2>Flow, Tree or List: your choice</h2>
            <p>Switch views in one click. Every view shows the same connected plan.</p>
          </div>
          <div className="views3">
            {views.map(([img, t, d]) => (
              <div className="vcard" key={img}>
                <Image src={`/img/${img}.png`} alt={`${t} in Goalificus`} width={1853} height={1250} sizes="(max-width: 1024px) 100vw, 400px" />
                <div><h3>{t}</h3><p>{d}</p></div>
              </div>
            ))}
          </div>

          {features.map((f, i) => {
            const text = (
              <div>
                <div className="eyebrow">{f.eyebrow}</div>
                <h3>{f.title}</h3>
                <p>{f.text}</p>
                <ul>{f.points.map((p) => <li key={p}>{p}</li>)}</ul>
              </div>
            );
            const shot = (
              <div className="shot">
                <Image src={`/img/${f.img}.png`} alt={f.alt} width={f.w} height={f.h} sizes="(max-width: 1024px) 100vw, 660px" />
              </div>
            );
            const rev = i % 2 === 1;
            return (
              <div className={"split" + (i === 0 ? " wide" : "") + (rev ? " rev" : "")} key={f.img}>
                {rev ? <>{shot}{text}</> : <>{text}{shot}</>}
              </div>
            );
          })}
        </div>
      </section>

      <Pricing />
      <Reasons />
      <Compare />
      <Download />
      <Faq />
      <FinalCta />
    </>
  );
}
