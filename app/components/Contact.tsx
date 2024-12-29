import { Button } from "./ui/button"
import { Input } from ".//ui/input"
import { Textarea } from "./ui/textarea"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "./ui/card"

export default function Contact() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Contact Me</CardTitle>
        <CardDescription>Feel free to reach out if you have any questions or opportunities!</CardDescription>
      </CardHeader>
      <CardContent>
        <form>
          <div className="grid w-full items-center gap-4">
            <div className="flex flex-col space-y-1.5">
              <Input id="name" placeholder="Your Name" />
            </div>
            <div className="flex flex-col space-y-1.5">
              <Input id="email" placeholder="Your Email" type="email" />
            </div>
            <div className="flex flex-col space-y-1.5">
              <Textarea id="message" placeholder="Your Message" />
            </div>
          </div>
        </form>
      </CardContent>
      <CardFooter>
        <Button>Send Message</Button>
      </CardFooter>
    </Card>
  )
}

