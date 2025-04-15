import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "./ui/card";

const projects = [
  {
    title: "Automated Theorem Proving",
    description:
      "A Lean-based automated theorem proving system for Machine Learning.",
    link: "https://www.autores.one/",
  },
];

export default function Projects() {
  return (
    <section className="mb-8">
      <h2 className="text-2xl font-bold mb-4">Projects</h2>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project, index) => (
          <Card key={index}>
            <CardHeader>
              <CardTitle>{project.title}</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription>{project.description}</CardDescription>
              <a
                href={project.link}
                className="text-primary hover:underline mt-2 inline-block"
              >
                View Project
              </a>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}
