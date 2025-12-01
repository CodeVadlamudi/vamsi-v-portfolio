import { Button } from "./ui/button";
import { Progress } from "./ui/progress";

export default function SkillsCards() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-5 items-start">
      <div className="rounded-lg overflow-hidden border border-border">
        <div className="p-4 border-b bg-accent flex items-center justify-between">
          <h2>Frontend Technologies:</h2>
          <Button variant="outline" size="sm">
            1
          </Button>
        </div>
        <div className="p-6 space-y-4">
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <h3>HTML5</h3>
              <span className="text-sm">92%</span>
            </div>
            <Progress value={92} />
          </div>
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <h3>CSS3</h3>
              <span className="text-sm">78%</span>
            </div>
            <Progress value={78} />
          </div>
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <h3>React</h3>
              <span className="text-sm">52%</span>
            </div>
            <Progress value={52} />
          </div>
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <h3>Tailwind CSS</h3>
              <span className="text-sm">70%</span>
            </div>
            <Progress value={70} />
          </div>
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <h3>Next.js</h3>
              <span className="text-sm">50%</span>
            </div>
            <Progress value={50} />
          </div>
        </div>
      </div>

      <div className="rounded-lg overflow-hidden border border-border">
        <div className="p-4 border-b bg-accent flex items-center justify-between">
          <h2>UI Components:</h2>
          <Button variant="outline" size="sm">
            2
          </Button>
        </div>
        <div className="p-6 space-y-4">
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <h3>Shadcn UI</h3>
              <span className="text-sm">60%</span>
            </div>
            <Progress value={66} />
          </div>
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <h3>Acetemity UI</h3>
              <span className="text-sm">34%</span>
            </div>
            <Progress value={34} />
          </div>
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <h3>React Bits</h3>
              <span className="text-sm">42%</span>
            </div>
            <Progress value={42} />
          </div>
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <h3>Material UI</h3>
              <span className="text-sm">44%</span>
            </div>
            <Progress value={44} />
          </div>
        </div>
      </div>

      <div className="rounded-lg overflow-hidden border border-border">
        <div className="p-4 border-b bg-accent flex items-center justify-between">
          <h2>Design:</h2>
          <Button variant="outline" size="sm">
            3
          </Button>
        </div>
        <div className="p-6 space-y-4">
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <h3>Figma</h3>
              <span className="text-sm">56%</span>
            </div>
            <Progress value={56} />
          </div>
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <h3>Responsive Web Design</h3>
              <span className="text-sm">88%</span>
            </div>
            <Progress value={88} />
          </div>
        </div>
      </div>

      <div className="rounded-lg overflow-hidden border border-border">
        <div className="p-4 border-b bg-accent flex items-center justify-between">
          <h2>Tool:</h2>
          <Button variant="outline" size="sm">
            4
          </Button>
        </div>
        <div className="p-6 space-y-4">
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <h3>Git</h3>
              <span className="text-sm">55%</span>
            </div>
            <Progress value={55} />
          </div>
        </div>
      </div>
    </div>
  );
}
