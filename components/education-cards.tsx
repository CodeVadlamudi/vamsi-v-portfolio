"use client";

import { CalendarDaysIcon, Star } from "lucide-react";
import { motion } from "motion/react";

function EducationCards({
  degree,
  branch,
  college,
  startEndDate,
  mark,
  index,
}: {
  degree: string;
  branch: string;
  college: string;
  startEndDate: string;
  mark: string;
  index: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      viewport={{ once: true }}
      className="bg-background p-8 border rounded-lg space-y-4 border-border border-b-4 border-b-accent-foreground"
    >
      <div className="">
        <h3 className="text-xl font-semibold">{degree} </h3>
        <h4>{branch}</h4>
        <h5 className="text-sm sm:text-base text-neutral-500 dark:text-neutral-400">
          {college}
        </h5>
      </div>
      <div className="flex items-center gap-x-2">
        <CalendarDaysIcon size={16} />
        <span className="text-sm">{startEndDate}</span>
      </div>

      <div className="inline-flex items-center gap-x-2 bg-accent px-2 py-1 rounded-sm">
        <Star size={16} className="fill-accent-foreground" />
        <span className="text-sm font-medium">{mark}</span>
      </div>
    </motion.div>
  );
}
export default EducationCards;
