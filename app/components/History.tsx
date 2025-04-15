import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";

export default function History() {
  return (
    <section className="mb-8">
      <h2 className="text-2xl font-bold mb-4">Skills</h2>
      <Card className="mb-8">
        <CardHeader>
          <CardTitle className="text-3xl font-bold">Naoto Onda</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-xl">Developer</p>
          <p className="mt-4">
            Welcome to my portfolio! I&apos;m passionate about creating AI
            mathematician.
          </p>
        </CardContent>
      </Card>
    </section>
  );
}
