export type Profile = {
  education: string;
  interests: string[];
  skills: string[];
  goals: string;
};

export type CareerPath = {
  title: string;
  whyItFits: string;
  skills: { name: string; youHaveIt: boolean }[];
  roadmap: { phase: string; steps: string[] }[];
};

export type Advice = {
  careerPaths: CareerPath[];
};