import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ExternalLink } from "lucide-react";
import { profile } from "@/data/profile";

export default function Introduction() {
  return (
    <Card className="mb-8">
      <CardHeader>
        <CardTitle className="text-3xl font-bold">{profile.name}</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-xl">{profile.title}</p>
        <p className="mt-4">{profile.description}</p>
        <div className="flex flex-wrap gap-4 mt-4">
          {profile.socialLinks.map((link) => (
            <Button key={link.label} variant="outline" asChild>
              <a
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
              >
                {link.label} <ExternalLink className="ml-2 h-4 w-4" />
              </a>
            </Button>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
