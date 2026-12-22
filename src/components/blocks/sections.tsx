"use client";
import { useState } from "react";
import { BarChart3, Check, Users, Wallet } from "lucide-react";
import s from "./sections.module.css";

const metrics = [
  {
    label: "Visitors",
    value: "24,816",
    icon: Users,
    bars: [12, 20, 14, 31, 25, 39, 48, 40, 58, 65, 60, 74],
  },
  {
    label: "Signups",
    value: "1,482",
    icon: BarChart3,
    bars: [8, 32, 21, 43, 12, 43, 55, 65, 33, 52, 69, 82],
  },
  {
    label: "Revenue",
    value: "$9,240",
    icon: Wallet,
    bars: [15, 23, 20, 30, 32, 40, 52, 44, 67, 77, 65, 90],
  },
];

export function Analytics() {
  const [index, setIndex] = useState(0);
  return (
    <>
      <small>Insights</small>
      <h1>See where growth starts.</h1>
      <div className={s.grid}>
        {metrics.map(({ label, value, icon: Icon }, i) => (
          <button
            key={label}
            aria-pressed={i === index}
            onClick={() => setIndex(i)}
            className={s.panel}
          >
            <Icon size="1.25em" />
            <p>{label}</p>
            <strong>{value}</strong>
          </button>
        ))}
      </div>
      <div className={s.panel} aria-live="polite">
        {metrics[index].label} · Monthly trend
        <div className={s.bars}>
          {metrics[index].bars.map((height, i) => (
            <i key={i} style={{ height: height + "%" }} />
          ))}
        </div>
      </div>
    </>
  );
}

const steps = [
  [
    "Draft",
    "Write together and keep every revision in one place.",
    "Outline the story",
    "Write the first draft",
  ],
  [
    "Review",
    "Share a private preview and resolve feedback.",
    "Invite editors",
    "Approve final copy",
  ],
  [
    "Publish",
    "Schedule the release and notify your audience.",
    "Set a publish date",
    "Send the newsletter",
  ],
];
export function Tour() {
  const [step, setStep] = useState(0);
  return (
    <>
      <small>Publishing workflow</small>
      <h1>From idea to inbox.</h1>
      <div className={s.split}>
        <div>
          {steps.map(([title, body], i) => (
            <button
              className={s.panel}
              key={title}
              aria-pressed={i === step}
              onClick={() => setStep(i)}
            >
              0{i + 1}　{title}
              {i === step && <p>{body}</p>}
            </button>
          ))}
        </div>
        <div className={s.panel} aria-live="polite">
          <small>Weekly digest</small>
          <strong>{steps[step][0]}</strong>
          {steps
            .slice(0, step + 1)
            .flatMap((row) => row.slice(2))
            .map((task) => (
              <p key={task}>
                <Check size="1em" /> {task}
              </p>
            ))}
          <progress max={3} value={step + 1} aria-label="Workflow progress" />
        </div>
      </div>
    </>
  );
}

const plans = [
  {
    name: "Starter",
    price: 0,
    features: ["One project", "1 GB storage", "Community support"],
  },
  {
    name: "Pro",
    price: 20,
    features: ["Unlimited projects", "50 GB storage", "Priority support"],
  },
  {
    name: "Studio",
    price: 50,
    features: ["Shared workspace", "500 GB storage", "Team permissions"],
  },
];
export function Plans() {
  const [annual, setAnnual] = useState(false);
  const [selected, setSelected] = useState("Pro");
  return (
    <>
      <small>Pricing</small>
      <h1>Find your plan.</h1>
      <div className={s.toggle}>
        {["Monthly", "Yearly · save 20%"].map((label, i) => (
          <button
            key={label}
            aria-pressed={annual === Boolean(i)}
            onClick={() => setAnnual(Boolean(i))}
          >
            {label}
          </button>
        ))}
      </div>
      <div className={s.grid}>
        {plans.map(({ name, price, features }) => (
          <div className={s.panel} key={name}>
            {name}
            <strong>
              ${annual ? price * 0.8 : price}
              <span> / month</span>
            </strong>
            <p>
              {annual
                ? "$" + price * 12 * 0.8 + " billed yearly"
                : "Billed monthly"}
            </p>
            {features.map((feature) => (
              <p key={feature}>
                <Check size="1em" /> {feature}
              </p>
            ))}
            <button
              className={s.select}
              aria-pressed={selected === name}
              onClick={() => setSelected(name)}
            >
              {selected === name ? "Selected" : "Choose " + name}
            </button>
          </div>
        ))}
      </div>
    </>
  );
}

export function Calculator() {
  const [seats, setSeats] = useState(12);
  return (
    <>
      <small>Team pricing</small>
      <h1>One plan for your team.</h1>
      <div className={s.panel}>
        <label>
          Team size <b>{seats} seats</b>
          <input
            type="range"
            min={1}
            max={50}
            value={seats}
            onChange={(e) => setSeats(e.target.valueAsNumber)}
          />
        </label>
        <p>$12 per seat each month</p>
        <strong aria-live="polite">
          ${seats * 12}
          <span> / month</span>
        </strong>
        <p>
          <Check size="1em" /> Unlimited projects
        </p>
        <p>
          <Check size="1em" /> Shared workspace
        </p>
      </div>
    </>
  );
}
