import { Badge } from "./ui/badge";

const skills = [
  "Python",
  "Lean",
  "Go",
  "TypeScript",
  "PostgreSQL",
  "MySQL",
  "Git",
  "Docker",
];

export default function Skills() {
  return (
    <section className="mb-8">
      <h2 className="text-2xl font-bold mb-4">Skills</h2>
      <div className="flex flex-wrap gap-2">
        {skills.map((skill, index) => (
          <Badge key={index} variant="secondary">
            {skill}
          </Badge>
        ))}
      </div>
    </section>
  );
}
