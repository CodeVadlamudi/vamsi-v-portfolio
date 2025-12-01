import { motion } from "motion/react";
import Link from "next/link";
import { Button } from "./ui/button";

export default function ProjectCards({
  topic,
  title,
  description,
  techStack,
  liveDemoLink,
  index,
}: {
  topic: string;
  title: string;
  description: string;
  techStack: string[];
  liveDemoLink: string;
  index: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      viewport={{ once: true }}
      className="bg-background p-8 border border-border rounded-lg shadow-sm hover:shadow-xl transition-shadow duration-300 space-y-4"
    >
      <h5 className="bg-accent inline-block rounded px-2 py-0.5 text-sm font-medium">
        {topic}
      </h5>
      <h3 className="font-semibold text-lg">{title}</h3>
      <p className="text-sm text-muted-foreground">{description}</p>

      <ul className="flex items-center gap-2 flex-wrap">
        {techStack.map((tech) => (
          <li
            key={tech}
            className="text-sm text-foreground bg-accent px-2 py-1 rounded"
          >
            {tech}
          </li>
        ))}
      </ul>

      <Button asChild className="w-full">
        <Link href={liveDemoLink} target="_blank">
          Live Demo
        </Link>
      </Button>
    </motion.div>
  );
}
