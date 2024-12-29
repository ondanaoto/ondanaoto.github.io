import { Card, CardContent, CardHeader, CardTitle } from "./ui/card"

export default function Introduction() {
  return (
    <Card className="mb-8">
      <CardHeader>
        <CardTitle className="text-3xl font-bold">Naoto Onda</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-xl">Developer</p>
        <p className="mt-4">
          Welcome to my portfolio!
        </p>
      </CardContent>
    </Card>
  )
}

