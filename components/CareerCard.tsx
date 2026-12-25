import type { CareerPath } from "@/types/advice";

export default function CareerCard({ path }: { path: CareerPath }) {
  return (
    <article className="rounded-2xl bg-white p-6 shadow-md">
      <h2 className="text-xl font-bold text-indigo-700">{path.title}</h2>
      <p className="mt-2 text-gray-700">{path.whyItFits}</p>

      <h3 className="mt-4 font-semibold">Skills you need</h3>
      <ul className="mt-2 flex flex-wrap gap-2">
        {path.skills.map((skill) => (
          <li
            key={skill.name}
            className={`rounded-full px-3 py-1 text-sm ${
              skill.youHaveIt
                ? "bg-green-100 text-green-800"
                : "bg-amber-100 text-amber-900"
            }`}
          >
            {skill.name} · {skill.youHaveIt ? "Have it" : "Gap"}
          </li>
        ))}
      </ul>

      <h3 className="mt-4 font-semibold">Learning roadmap</h3>
      <div className="mt-2 space-y-3">
        {path.roadmap.map((phase) => (
          <div key={phase.phase}>
            <p className="font-medium text-gray-900">{phase.phase}</p>
            <ul className="list-disc pl-5 text-gray-700">
              {phase.steps.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </article>
  );
}