import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { ExternalLink } from "lucide-react";

export default function Introduction() {
  return (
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
        <div className="flex flex-wrap gap-4 mt-4">
          <Button variant="outline" asChild>
            <a
              href="https://github.com/ondanaoto"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub <ExternalLink className="ml-2 h-4 w-4" />
            </a>
          </Button>
          <Button variant="outline" asChild>
            <a
              href="https://x.com/sugakuyaro"
              target="_blank"
              rel="noopener noreferrer"
            >
              X <ExternalLink className="ml-2 h-4 w-4" />
            </a>
          </Button>
          <Button variant="outline" asChild>
            <a
              href="https://note.com/sugakuyaro"
              target="_blank"
              rel="noopener noreferrer"
            >
              Note <ExternalLink className="ml-2 h-4 w-4" />
            </a>
          </Button>
          <Button variant="outline" asChild>
            <a
              href="https://www.youtube.com/@SUGAKUBOYZ"
              target="_blank"
              rel="noopener noreferrer"
            >
              YouTube <ExternalLink className="ml-2 h-4 w-4" />
            </a>
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
