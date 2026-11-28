
export type Opportunity = {
  id: string;
  company: string;
  role: string;
  type: "Internship" | "Full-time" | "Scholarship" | "Student Program";
  location: string;
  deadline: string;
  tags: string[];
  match: string;
  status: "Matched" | "Review" | "Incomplete";
  initials: string;
  color: string;
  isDemo: boolean;
};

export const opportunities: Opportunity[] = [
  {
    id: "demo-001",
    company: "Microsoft",
    role: "Software Engineering Intern",
    type: "Internship",
    location: "Bangalore / Remote",
    deadline: "Demo deadline: Dec 15",
    tags: ["Python", "DSA", "React"],
    match: "Strong skill overlap",
    status: "Matched",
    initials: "M",
    color: "bg-blue-600",
    isDemo: true,
  },
  {
    id: "demo-002",
    company: "Google",
    role: "Student Developer Program",
    type: "Student Program",
    location: "Online",
    deadline: "Demo deadline: Dec 20",
    tags: ["JavaScript", "Problem Solving"],
    match: "Review requirements",
    status: "Review",
    initials: "G",
    color: "bg-emerald-600",
    isDemo: true,
  },
  {
    id: "demo-003",
    company: "Adobe",
    role: "Product Engineering Intern",
    type: "Internship",
    location: "Noida",
    deadline: "Demo deadline: Dec 28",
    tags: ["React", "Java", "SQL"],
    match: "Missing information",
    status: "Incomplete",
    initials: "A",
    color: "bg-red-500",
    isDemo: true,
  },
];
