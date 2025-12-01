"use client";

import { MoveRightIcon } from "lucide-react";
import { motion } from "motion/react";
import Link from "next/link";
import { Button } from "./ui/button";

function AboutSection() {
  return (
    <div>
      <section className="flow-root bg-zinc-50 px-5">
        <div className="container lg:max-w-4xl mx-auto my-20 md:my-24 lg:my-28 xl:my-32 2xl:my-36 space-y-10">
          <header className="text-center">
            <motion.h3
              initial={{ x: -50, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-base md:text-lg font-medium"
            >
              About Me
            </motion.h3>
            <h2 className="text-2xl md:text-4xl font-semibold">
              Here is a{" "}
              <span className="decoration-orange-400 underline">little</span>{" "}
              background:
            </h2>
          </header>

          <div className="text-center space-y-4 lg:space-y-6">
            <p className="text-base lg:text-lg">
              I'm a passionate Front-End Developer specializing in React.js,
              Next.js, and modern web technologies. Experienced in building
              scalable web applications.
            </p>
            <p className="text-base lg:text-lg">
              What I do: I build responsive, high-performance web applications
              using React.js and Next.js, collaborating with teams and staying
              up to date with modern web technologies.
            </p>
            <p className="text-base lg:text-lg">
              When I'm not coding, you can find me exploring new technologies,
              contributing to open-source projects, or spending time with my
              family.
            </p>
            <Button asChild>
              <Link href="/about">
                Read More <MoveRightIcon />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}

export default AboutSection;
