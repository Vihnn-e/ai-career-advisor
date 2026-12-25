import type { Advice } from "@/types/advice";

export const mockAdvice: Advice = {
  careerPaths: [
    {
      title: "Data Analyst",
      whyItFits:
        "You enjoy working with numbers and finding patterns, and the skills you listed already cover the basics.",
      skills: [
        { name: "Excel", youHaveIt: true },
        { name: "SQL", youHaveIt: false },
        { name: "Data visualisation", youHaveIt: false },
        { name: "Statistics basics", youHaveIt: false },
      ],
      roadmap: [
        {
          phase: "Months 1-2: Foundations",
          steps: ["Learn SQL queries", "Practise with real datasets"],
        },
        {
          phase: "Months 3-4: Projects",
          steps: ["Build a dashboard", "Publish two case studies"],
        },
      ],
    },
    {
      title: "Frontend Developer",
      whyItFits:
        "You like building things people can see and use, and you already know some web basics.",
      skills: [
        { name: "HTML and CSS", youHaveIt: true },
        { name: "JavaScript", youHaveIt: false },
        { name: "React", youHaveIt: false },
        { name: "Git and GitHub", youHaveIt: false },
      ],
      roadmap: [
        {
          phase: "Months 1-2: Core web skills",
          steps: ["Learn modern JavaScript", "Build three small pages"],
        },
        {
          phase: "Months 3-4: React",
          steps: ["Learn components and hooks", "Build and deploy one app"],
        },
      ],
    },
    {
      title: "IT Support Specialist",
      whyItFits:
        "You like solving problems and helping people, and this path has a quick way in.",
      skills: [
        { name: "Troubleshooting", youHaveIt: true },
        { name: "Networking basics", youHaveIt: false },
        { name: "Operating systems", youHaveIt: false },
        { name: "Customer communication", youHaveIt: false },
      ],
      roadmap: [
        {
          phase: "Months 1-2: Fundamentals",
          steps: ["Study networking basics", "Practise on Windows and Linux"],
        },
        {
          phase: "Months 3-4: Certification",
          steps: [
            "Prepare for an entry-level IT certificate",
            "Apply for helpdesk roles",
          ],
        },
      ],
    },
  ],
};