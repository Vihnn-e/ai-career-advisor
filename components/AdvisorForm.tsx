"use client";

import { useState } from "react";
import type { Profile } from "@/types/advice";

const EDUCATION = [
  "Secondary school",
  "Diploma or OND",
  "Bachelor's degree (in progress)",
  "Bachelor's degree (completed)",
  "Master's degree or higher",
  "Self-taught",
];

const SKILLS_BY_INTEREST: Record<string, string[]> = {
  "Web development": ["HTML and CSS", "JavaScript", "TypeScript", "React", "Next.js", "Node.js", "Tailwind CSS", "REST APIs", "Git and GitHub"],
  "Data and analytics": ["Excel", "SQL", "Python", "Power BI", "Tableau", "Statistics", "Data cleaning", "Pandas"],
  "AI and machine learning": ["Python", "Machine learning", "Statistics", "NumPy and Pandas", "Deep learning", "Prompt engineering", "Linear algebra"],
  "Cybersecurity": ["Networking basics", "Linux", "Python", "Security fundamentals", "Ethical hacking", "Cryptography basics"],
  "Cloud and DevOps": ["Linux", "Docker", "AWS", "Azure", "CI/CD", "Bash scripting", "Git and GitHub"],
  "Mobile apps": ["Java", "Kotlin", "Swift", "Dart", "Flutter", "React Native"],
  "UI/UX design": ["Figma", "User research", "Wireframing", "Prototyping", "Design systems", "HTML and CSS"],
  "Game development": ["C++", "C#", "Unity", "Unreal Engine", "Game design", "Maths and physics basics"],
  "IT support and networking": ["Windows troubleshooting", "Hardware repair", "Networking basics", "Active Directory", "Customer service", "Linux"],
};

const INTERESTS = Object.keys(SKILLS_BY_INTEREST);
const GENERAL = ["Communication", "Problem solving", "Teamwork", "Writing documentation"];

// One group of skills per picked interest. A skill shows once, under the first interest that has it.
function buildGroups(interests: string[]) {
  const seen = new Set<string>();
  const groups: { title: string; skills: string[] }[] = [];
  for (const title of [...interests, "General skills"]) {
    const list = title === "General skills" ? GENERAL : SKILLS_BY_INTEREST[title];
    const skills = list.filter((s) => !seen.has(s));
    skills.forEach((s) => seen.add(s));
    if (skills.length > 0) groups.push({ title, skills });
  }
  return groups;
}

const empty: Profile = { education: "", interests: [], skills: [], goals: "" };
const field = "mt-1 w-full rounded-lg border border-gray-300 bg-white p-3";

type ChipsProps = {
  options: string[];
  selected: string[];
  onToggle: (option: string) => void;
};

function Chips({ options, selected, onToggle }: ChipsProps) {
  return (
    <div className="mt-2 flex flex-wrap gap-2">
      {options.map((option) => {
        const on = selected.includes(option);
        return (
          <button
            key={option}
            type="button"
            aria-pressed={on}
            onClick={() => onToggle(option)}
            className={`rounded-full border px-3 py-1 text-sm ${
              on
                ? "border-indigo-600 bg-indigo-600 text-white"
                : "border-gray-300 bg-white text-gray-800 hover:border-indigo-400"
            }`}
          >
            {on ? "✓ " : ""}
            {option}
          </button>
        );
      })}
    </div>
  );
}

type Props = {
  onSubmit: (profile: Profile) => void;
  loading: boolean;
};

export default function AdvisorForm({ onSubmit, loading }: Props) {
  const [form, setForm] = useState<Profile>(empty);
  const [otherSkill, setOtherSkill] = useState("");
  const [error, setError] = useState("");

  const toggle = (name: "interests" | "skills") => (option: string) =>
    setForm((current) => ({
      ...current,
      [name]: current[name].includes(option)
        ? current[name].filter((item) => item !== option)
        : [...current[name], option],
    }));

  const groups = buildGroups(form.interests);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (form.interests.length === 0) {
      setError("Pick at least one interest.");
      return;
    }
    setError("");
    // keep only skills that are still on screen (an unpicked interest removes its skills)
    const visible = new Set(groups.flatMap((g) => g.skills));
    const kept = form.skills.filter((s) => visible.has(s));
    const extra = otherSkill.trim();
    onSubmit({ ...form, skills: extra ? [...kept, extra] : kept });
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-6 rounded-2xl bg-white p-6 shadow-md"
    >
      <label className="block font-medium">
        Education background
        <select
          required
          value={form.education}
          onChange={(e) => setForm({ ...form, education: e.target.value })}
          className={field}
        >
          <option value="">Select one...</option>
          {EDUCATION.map((level) => (
            <option key={level} value={level}>
              {level}
            </option>
          ))}
        </select>
      </label>

      <div>
        <p className="font-medium">What are you interested in? (pick any)</p>
        <Chips
          options={INTERESTS}
          selected={form.interests}
          onToggle={toggle("interests")}
        />
        {error && <p className="mt-2 text-sm text-red-600">{error}</p>}
      </div>

      {form.interests.length > 0 && (
        <div className="space-y-4">
          <p className="font-medium">Which of these skills do you already have?</p>
          {groups.map((group) => (
            <div key={group.title}>
              <p className="text-sm font-semibold text-gray-500">{group.title}</p>
              <Chips
                options={group.skills}
                selected={form.skills}
                onToggle={toggle("skills")}
              />
            </div>
          ))}
          <input
            maxLength={60}
            value={otherSkill}
            onChange={(e) => setOtherSkill(e.target.value)}
            placeholder="Another skill not listed (optional)"
            className={field}
          />
        </div>
      )}

      <label className="block font-medium">
        Career goals (optional)
        <textarea
          rows={2}
          maxLength={300}
          value={form.goals}
          onChange={(e) => setForm({ ...form, goals: e.target.value })}
          placeholder="e.g. work remotely, get my first tech job in a year"
          className={field}
        />
      </label>

      <button
        type="submit"
        disabled={loading}
        className="w-full rounded-lg bg-indigo-600 p-3 font-semibold text-white hover:bg-indigo-700 disabled:opacity-60"
      >
        {loading ? "Thinking..." : "Get my career advice"}
      </button>
    </form>
  );
}