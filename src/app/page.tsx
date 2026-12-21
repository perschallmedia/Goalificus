import Image from "next/image";
import { site } from "@/lib/site";
import { TryButton, BuyLink } from "@/components/Buttons";
import { Pricing, Compare, Faq } from "@/components/Sections";
import { Download } from "@/components/Download";

const apps = [
  ["Todoist Pro", "Tasks, without the bigger picture", "$60"], ["TickTick Premium", "Tasks and habits", "$49.99"],
  ["Notion Plus", "Pages you assemble yourself", "$120"], ["YNAB", "A budgeting method to learn", "$109"],
];

const dims = [
  { c: "var(--b)", cue: "In complete silence", big: "Your MIND", p: "All that remains are your thoughts and feelings. Your personality, your memories, your ambitions and your dreams. Everything that makes you who you are.", chips: ["Thoughts", "Memories", "Dreams"] },
  { c: "var(--o)", cue: "Open your eyes", big: "Your BODY", p: "Your hands, your arms, your legs. A slight headache, some tension in your shoulders. You become aware of your health, your energy and your strength.", chips: ["Health", "Energy", "Strength"] },
  { c: "var(--g)", cue: "Now look around", big: "Your LIFE", p: "Bills waiting to be paid. Work clothes on a chair. A calendar full of commitments. A home, a career, relationships and dreams that reach far beyond this moment.", chips: ["Home", "Career", "Family", "Money"] },
];

const tools = [
  { c: "blue", t: "Agenda", s: "Organize and execute.", p: "Connect your long-term vision to your daily activities. Organize your goals, plans, projects, and tasks through three complementary perspectives: Flow View, Tree View, and List View." },
  { c: "green", t: "Budget", s: "Manage your resources.", p: "Track your income, expenses, and savings to better align your financial resources with your personal goals and future ambitions." },
  { c: "violet", t: "Journal", s: "Reflect and improve.", p: "Capture experiences, evaluate progress, and learn from your results through your Daily Journal and Fitness Journal." },
];



const views = [
  ["view-flow", "Flow View", "One focused path from Vision to the Task in front of you."],
  ["view-tree", "Tree View", "The big picture in four linked columns."],
  ["view-list", "List View", "Every item in one table to sort, filter and review."],
];

const fourTools = [
  {
    eyebrow: "Vision Planner", title: "Plan years ahead, one Era at a time", img: "vision-tab", w: 1414, h: 1161,
    text: "Divide your future into up to five Eras, such as Get Grounded, Build Momentum and Freedom and Balance. Each Era holds its Goals and a milestone that marks when you have arrived.",
    alt: "The Vision tab showing an Era with Goals grouped by Mind, Body and Life",
    points: ["Up to 5 Eras with milestones", "Goals grouped by Mind, Body and Life", "Import a ready-made roadmap to start fast"],
  },
  {
    eyebrow: "Agenda", title: "Scheduling that fits real life", img: "agenda-calendar", w: 1451, h: 722,
    text: "A calendar and three-day Agenda show what is due, while flexible Tasks wait in Unscheduled Tasks until their week, month or quarter. A Multi-Stop Trip gathers a day of errands into one place, with a checklist for each stop and a Shopping list.",
    alt: "The calendar beside a three-day Agenda of Tasks and bills",
    points: ["Repeats like \u201cEvery Mon, Wed & Fri\u201d or \u201cSecond Tuesday\u201d", "Seasonal Tasks, such as April through October", "Specific day, general time or flexible windows", "Multi-Stop Trips with a checklist per stop and a Food and Non-food Shopping list"],
  },
  {
    eyebrow: "Budget", title: "A household Budget that reminds you", img: "budget", w: 1423, h: 2191, tall: true,
    text: "Track paychecks, bills, credit cards and bank balances for everyone in your household. Every bill becomes a reminder in your Agenda automatically.",
    alt: "The Budget tab with totals, bank balances, paychecks, bills by category and credit cards",
    points: ["Bills grouped by category with monthly totals", "Weekly, every-2-weeks and monthly repeats", "Totals by person, with planned savings"],
  },
  {
    eyebrow: "Journal", title: "Reflect, then adjust", img: "journal-tab", w: 1418, h: 1857,
    text: "The Progress Journal walks you through what happened, what worked, what did not and why, then asks the three Triple Loop questions beside the picture of the loops. The Fitness Journal does the same for diet, exercise and progress, beside your own written plan and picture.",
    alt: "The Journal tab with four sub-tabs, the guided Progress Journal form with the Triple Loop picture beside its three questions, and the Where each answer goes guide",
    points: ["Daily, Weekly and Monthly reviews", "Save and Make Changes edits your Agenda", "A Fitness Journal and Fitness Plan of your own"],
  },
];

const storage = [
  { icon: "local", t: "Local", s: "SQLite on device", p: "Everything stays on your computer. Works fully offline.", badge: "Included" },
  { icon: "cloud", t: "BYO Cloud", s: "Encrypted sync", p: "Sync through your own Google Drive, iCloud Drive, OneDrive or Dropbox, encrypted on your computer first.", badge: "Included" },
  { icon: "managed", t: "Managed", s: "Hosted service", p: "We host and sync for you, billed monthly. Optional.", badge: "Coming later" },
];

function StoreIcon({ k }: { k: string }) {
  const p = { width: 30, height: 30, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.6, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, "aria-hidden": true };
  if (k === "local") return <svg {...p}><path d="M22 12H2" /><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z" /><path d="M6 16h.01M10 16h.01" /></svg>;
  if (k === "cloud") return <svg {...p}><path d="M12 13v8" /><path d="m8 17 4-4 4 4" /><path d="M20.88 18.09A5 5 0 0 0 18 9h-1.26A8 8 0 1 0 3 16.29" /></svg>;
  return <svg {...p}><rect x="2" y="3" width="20" height="8" rx="2" /><rect x="2" y="13" width="20" height="8" rx="2" /><path d="M6 7h.01M6 17h.01" /></svg>;
}

export default function Home() {
  return (
    <>
      {/* 1. Hero */}
      <header className="hero">
        <div className="wrap">
          <span className="pill">Version 1.0 for Mac, Windows and Linux</span>
          <h1 className="one">One Life. One Vision. <span className="grad">One Unified System.</span></h1>
          <p className="what">A complete life-management system that connects your vision to your daily tasks.</p>
          <p className="lead">Rather than managing your goals, projects, tasks, finances, and personal development separately, Goalificus brings them together into one unified system.</p>
          <div className="ctas"><TryButton /><BuyLink /></div>
          <p className="terms"><b>{site.trialDays}-day free trial, then {site.price} once.</b> No subscription for Local Storage or BYO Cloud.</p>
          <p className="fine">No account, email or credit card needed to try it.</p>
        </div>
        <div className="window">
          <div className="bar"><i style={{ background: "#ff5f57" }} /><i style={{ background: "#febc2e" }} /><i style={{ background: "#28c840" }} /><span>Goalificus: Agenda on an ultrawide display</span></div>
          <Image src="/img/ultrawide.png" alt="Goalificus on an ultrawide display with the Agenda, Flow View and Context Descriptions side by side" width={4913} height={1318} priority sizes="(max-width: 1440px) 100vw, 1360px" />
        </div>
      </header>

      <div className="wrap stats">
        <div><b>6 Levels</b>Vision to Task, all linked</div>
        <div><b>3 Dimensions</b>Mind, Body and Life</div>
        <div><b>4 Tools in 1</b>Vision Planner, Agenda, Budget, Journal</div>
        <div><b>BYO Cloud</b>Your own cloud drive</div>
        <div><b>{site.price} Once</b>No Subscription for Local or BYO Cloud</div>
      </div>

      {/* 2. Intro story: Mind, Body, Life, then the problem */}
      <section className="story" aria-labelledby="story-h">
        <div className="wrap">
          <div className="head">
            <div className="eyebrow">Before any software</div>
            <h2 id="story-h">Close your eyes. <span className="grad">Now look around.</span></h2>
            <p>Strip everything else away and three things remain, each one yours to look after.</p>
          </div>
          <div className="dims3">
            {dims.map((d) => (
              <div className="dc" style={{ "--c": d.c } as React.CSSProperties} key={d.big}>
                <div className="cue">{d.cue}</div>
                <div className="big">{d.big}</div>
                <p>{d.p}</p>
                <div className="dchips">{d.chips.map((x) => <span key={x}>{x}</span>)}</div>
              </div>
            ))}
          </div>

          <div className="mbl">
            <h3>Three interconnected dimensions of your existence</h3>
            <p className="lede">Each demands attention, and each influences the others. <b>A poor night of sleep shows up at work. A money worry shows up in your sleep.</b></p>
            <div className="diagram narrow mblpic">
              <a href="/img/mind-body-life-system.png" target="_blank" rel="noopener noreferrer" aria-label="Open the Mind, Body and Life System picture at full size" className="mblzoom"><Image src="/img/mind-body-life-system.png" alt="The Mind, Body and Life System: Mind covers knowledge, emotion, logic, communication, beliefs and values, personality and motivations. Body covers fitness, medical, hygiene, nutrition, and rest and recovery. Life covers household, social, financial, business and career, legal and recreational. Together they give clarity, energy and purpose." width={2500} height={1667} sizes="(max-width: 1248px) 100vw, 1200px" /></a>
            </div>
            <div className="mblnotes">
              <div style={{ "--c": "var(--b)" } as React.CSSProperties}><b>Mind</b><span>Goals about learning, mindset and habits of thought live here, next to the Journal reviews that test them.</span></div>
              <div style={{ "--c": "var(--o)" } as React.CSSProperties}><b>Body</b><span>Workouts, meals and recovery become Tasks, and the Fitness Journal and Fitness Plan keep the results beside them.</span></div>
              <div style={{ "--c": "var(--g)" } as React.CSSProperties}><b>Life</b><span>Household, money, work and relationships. The Budget turns every bill into a reminder in your Agenda.</span></div>
            </div>
            <p className="after">A goal that matters to your mind stalls when your body or your home has no room for it. And somehow you are expected to manage all of it, <b>competently, intelligently and purposefully</b>, with tools that treat it as one long list.</p>
          </div>

          <div className="threeq">
            <div className="diagram tqpic">
              <Image src="/img/three-questions.jpg" alt="Three questions: What constitutes my existence? Mind, Body, Life. How do I direct my existence? Vision, Goals, Plans, Projects and Tasks. How do I improve my existence? Triple Loop Learning." width={624} height={411} sizes="(max-width: 900px) 100vw, 560px" />
            </div>
            <div className="tqtext">
              <h3>One system answers all three</h3>
              <p><b>What you are.</b> Every item you create is placed in Mind, Body or Life, so List View can sort your whole plan by Dimension with one switch.</p>
              <p><b>Where you are going.</b> The same item also sits on a path from Vision down to a Task on today&apos;s Agenda, so nothing you do is cut off from why you are doing it.</p>
              <p><b>How you get better.</b> Journal reviews ask what worked and what did not, then let you change Tasks, Plans or your Vision itself in the same sitting.</p>
            </div>
          </div>

          <div className="need">
            <h3>You need more than a to-do list.<br /><span className="grad">You need a system.</span></h3>
            <p className="then">So you have tried the apps. Your goals sit in a notebook, your tasks in a to-do app, your bills in a budgeting app and your reflections somewhere else. None of them can tell you whether today&apos;s work moves your life forward.</p>
            <div className="appsplit">
              <div className="col">
                <div className="colhead"><b>Too simple</b><span>Does one job and stops there</span></div>
                {apps.slice(0, 2).map(([a, w, c]) => <div className="ac" key={a}><div><div className="app">{a}</div><div className="wh">{w}</div></div><div className="cost">{c}<small>every year</small></div></div>)}
              </div>
              <div className="vs" aria-hidden="true">+</div>
              <div className="col">
                <div className="colhead"><b>Too complicated</b><span>You build it, or you learn it</span></div>
                {apps.slice(2).map(([a, w, c]) => <div className="ac" key={a}><div><div className="app">{a}</div><div className="wh">{w}</div></div><div className="cost">{c}<small>every year</small></div></div>)}
              </div>
            </div>
            <div className="sumline">
              <span>A to-do app plus a budget app:</span><span className="strike">$169 a year</span>
              <span>Goalificus does both, plus more:</span><span className="ours">{site.price} once</span>
            </div>
            <p className="adapt">Your software should adapt to <span className="grad">your life.</span></p>
            <p className="adapt2">Not the other way around.</p>
          </div>
        </div>
      </section>

      {/* 3. The Complete Life Management System */}
      <section id="system" className="band">
        <div className="wrap">
          <div className="head">
            <div className="eyebrow">Goalificus</div>
            <h2>The Complete Life Management System</h2>
            <p>Goalificus is built on one core structure: a Direction to follow, the Dimensions of your life it covers, and three tools that turn it into daily action.</p>
          </div>
          <div className="diagram">
            <Image src="/img/goalificus-overview.png" alt="Goalificus Overview: Direction from Vision to Tasks, Dimensions of Mind, Body and Life, and the Agenda, Budget and Journal tools with Triple Loop Learning" width={2500} height={1667} sizes="(max-width: 1248px) 100vw, 1200px" />
          </div>
          <div className="prose two">
            <div>
              <h3>Direction: A Path You Can Follow</h3>
              <p>A Vision on its own is a wish. Goalificus gives it a shape by dividing your future into Eras, the chapters of your life such as getting grounded or building momentum, and then asking what has to be true by the end of each one. Those answers become Goals. Plans decide how you will reach them, and Phases let you take a Plan in stages so you are never trying to do everything at once.</p>
              <p>By the time the path reaches Projects and Tasks, the big picture has become something concrete enough to put on a calendar. Because every step stays linked to the one above it, you can change course at any level and see right away what that change touches below.</p>
            </div>
            <div>
              <h3>Dimensions: A Life Kept in Balance</h3>
              <p>Most planners treat life as one long to-do list, and the loudest area usually wins. Work crowds out health, and health crowds out the people and interests that make the effort worthwhile. Goalificus places every item in Mind, Body or Life, so you can see at a glance where your time and attention are going and which area has quietly been left behind.</p>
              <p>The three areas also feed each other. Better sleep and fitness sharpen your focus, a clearer mind makes better decisions at home and at work, and a steadier home life frees up energy for growth. Planning them side by side lets one area lift the others instead of competing with them.</p>
            </div>
          </div>
          <p className="intro center">The structure is carried out by three integrated tools:</p>
          <div className="trio">
            {tools.map((x) => (
              <div className={`tc ${x.c}`} key={x.t}>
                <h3>{x.t}</h3><div className="sub">{x.s}</div><p>{x.p}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. How the System Works */}
      <section id="how">
        <div className="wrap">
          <div className="head">
            <div className="eyebrow">How It Works</div>
            <h2>Six Levels, One Direction</h2>
            <p>Vision, Goals, Plans, Phases, Projects and Tasks work as one system. Planning moves outward from your Vision to daily action, and feedback from your Journal flows back in.</p>
          </div>
          <div className="diagram">
            <Image src="/img/goalificus-system.png" alt="The Goalificus System: Vision and Eras at the center, surrounded by Goals, Plans, Projects and Tasks, within Mind, Body and Life, with a Plan, Act, Reflect, Improve cycle and Triple Loop Learning" width={2500} height={1559} sizes="(max-width: 1248px) 100vw, 1200px" />
          </div>
          <div className="prose">
            <p>Each level works on a different horizon. Your Vision and its Eras look years ahead, Goals give each Era its targets, Plans and Phases cover the coming months and weeks, and Projects and Tasks fill your days. Most tools handle only one of these horizons, so the long view and the daily work drift apart. Goalificus keeps them on a single thread, so today&rsquo;s smallest Task and your biggest ambition are always part of the same picture.</p>
            <p>The system is also built to change. Life rarely goes to plan, and when something shifts, you do not start over. You adjust the level where the change belongs and keep everything else intact. A missed week becomes a rescheduled Task, a method that is not working becomes a revised Plan, and a new priority becomes a new Goal within your Vision.</p>
          </div>
          <div className="prose practice">
            <h3 className="h3big">Why Go for a Run on Tuesday?</h3>
            <p>Picture someone who wants to stay active for years to come. Their Goal is to run a 5K, and a Couch to 5K Plan will get them there, starting with a walk-run Phase. One Task in it reads: walk and jog for 20 minutes on Tuesday. On a tired morning, a line like that is easy to skip. It is much harder to skip when you can see the race, and the life you want, standing behind it.</p>
            <p>Real life rarely fits in one box. A run with a friend strengthens your Body, clears your Mind and makes time for someone in your Life, so a single item in Goalificus can belong to more than one of the three.</p>
          </div>
        </div>
      </section>

      {/* 5. The Learning Cycle */}
      <section id="cycle" className="band">
        <div className="wrap">
          <div className="head">
            <div className="eyebrow">The Learning Cycle</div>
            <h2>Plan. Act. Reflect. Improve.</h2>
            <p>Turn your vision into real progress through a continuous cycle of execution and learning.</p>
          </div>
          <div className="diagram narrow small cyclepic">
            <Image src="/img/triple-loop-learning.png" alt="Each level answers why for the one below it, from Vision to Tasks, within Mind, Body and Life. The Journal closes the loop with Single, Double and Triple Loop Learning, and a continuous cycle of Plan, Act, Reflect and Improve" width={2500} height={2600} sizes="(max-width: 800px) 100vw, 760px" />
          </div>
          <div className="twoway">
            <h3>A Two-Way Connection</h3>
            <p className="tw-lead">You are not just checking off Tasks. You can trace any action back to its purpose, then use what you have learned to refine the plan.</p>
            <div className="tw-grid">
              <div className="tw up">
                <div className="tw-h"><span className="arr" aria-hidden="true">&uarr;</span> Trace it back</div>
                <div className="tw-path">Task &rarr; Project &rarr; Phase &rarr; Plan &rarr; Goal &rarr; Vision</div>
                <p>Select any Task and see exactly which Goal and Vision it serves, so you always know why it matters.</p>
              </div>
              <div className="tw down">
                <div className="tw-h"><span className="arr" aria-hidden="true">&darr;</span> Feed it forward</div>
                <div className="tw-path">Journal &rarr; lesson &rarr; adjust the Task, Plan, Goal or Vision</div>
                <p>Link a Journal entry to the items it affects, and the lesson shows up right where you will act on it next.</p>
              </div>
            </div>
            <p className="motto">Envision your future. Organize your life. Execute with purpose. Continuously improve.</p>
          </div>
        </div>
      </section>

      {/* 6. Explore the Application */}
      <section id="features">
        <div className="wrap">
          <div className="head">
            <div className="eyebrow">Explore the Application</div>
            <h2>Flow, Tree or List: your choice</h2>
            <p>Switch views in one click. Every view shows the same connected plan.</p>
          </div>
          <div className="views3">
            {views.map(([img, t, d]) => (
              <div className="vcard" key={img}>
                <Image src={`/img/${img}.png`} alt={`${t} in Goalificus`} width={1853} height={1318} sizes="(max-width: 1024px) 100vw, 400px" />
                <div><h3>{t}</h3><p>{d}</p></div>
              </div>
            ))}
          </div>
          <div className="sorts">
            <div className="sort">
              <div className="chips"><span className="chip">Vision</span><span className="chip">Goals</span><span className="chip">Plans</span><span className="chip">Projects</span><span className="chip">Tasks</span></div>
              <h3>Direction Grouping (VGPPT)</h3>
              <p>Sort by the plan itself, following Vision, Goals, Plans, Projects and Tasks: Goals by Era, Plans by Goal, Projects by Plan, and Tasks by the Project or Plan they serve.</p>
            </div>
            <div className="sort">
              <div className="chips"><span className="chip mind">Mind</span><span className="chip body">Body</span><span className="chip life">Life</span></div>
              <h3>Dimension Grouping (MBL)</h3>
              <p>Flip the same switch to sort everything by the three Dimensions, Mind, Body and Life, and see at a glance where your effort is going.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Four Tools, One System */}
      <section id="tools" className="band">
        <div className="wrap">
          <div className="head">
            <div className="eyebrow">Four Tools, One System</div>
            <h2>Vision Planner, Agenda, Budget and Journal</h2>
            <p>Each tool is useful on its own. Together they share one plan, so nothing lives in isolation.</p>
          </div>
          {fourTools.map((f, i) => {
            const text = (
              <div>
                <div className="eyebrow">{f.eyebrow}</div>
                <h3>{f.title}</h3>
                <p>{f.text}</p>
                <ul>{f.points.map((p) => <li key={p}>{p}</li>)}</ul>
              </div>
            );
            const shot = (
              <div className={"shot" + (f.tall ? " tall" : "")}>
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

      {/* 8. Your Data, Your Choice */}
      <section id="data">
        <div className="wrap">
          <div className="head">
            <div className="eyebrow">Your Data, Your Choice</div>
            <h2>Your plans stay yours</h2>
            <p>Choose where Goalificus keeps your data. You can switch at any time, and your records are never sent to us.</p>
          </div>
          <div className="stores">
            {storage.map((x, i) => (
              <div className={"store" + (i === 0 ? " on" : "") + (i === 2 ? " later" : "")} key={x.t}>
                {i === 0 && <i className="dot" aria-hidden="true" />}
                <StoreIcon k={x.icon} />
                <h3>{x.t}</h3>
                <div className="s">{x.s}</div>
                <p>{x.p}</p>
                <span className={"badge" + (i === 2 ? " soon" : "")}>{x.badge}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9–12 */}
      <Pricing />
      <Compare />
      <Download />
      <Faq />
    </>
  );
}
