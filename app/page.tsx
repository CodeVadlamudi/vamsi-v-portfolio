"use client";

import { MapPinIcon, SquareCheckIcon } from "lucide-react";
import { motion } from "motion/react";
import Form from "next/form";
import Image from "next/image";
import Link from "next/link";
import EducationCards from "@/components/education-cards";
import Header from "@/components/Header";
import ProjectCards from "@/components/project-cards";
import SkillsCards from "@/components/skills-cards";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import heroImg from "@/images/hero-img.jpg";
import { cn } from "@/lib/utils";

export default function Home() {
  const socialMediaLinks = [
    { name: "LinkedIn", url: "https://www.linkedin.com/in/vamsi-vadlamudi1/" },
    { name: "GitHub", url: "https://github.com/CodeVadlamudi" },
    { name: "Website", url: "https://aptitechie.in/" },
  ];

  return (
    <div>
      <Header />

      <section className="relative flex min-h-svh w-full items-center justify-center bg-white dark:bg-black">
        <div
          className={cn(
            "absolute inset-0",
            "bg-size-[40px_40px]",
            "bg-[linear-gradient(to_right,#e4e4e7_1px,transparent_1px),linear-gradient(to_bottom,#e4e4e7_1px,transparent_1px)]",
            "dark:bg-[linear-gradient(to_right,#262626_1px,transparent_1px),linear-gradient(to_bottom,#262626_1px,transparent_1px)]",
          )}
        />
        {/* Radial gradient for the container to give a faded look */}
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-white mask-[radial-gradient(ellipse_at_center,transparent_20%,black)] dark:bg-black"></div>
        <section className="relative z-10 container lg:max-w-5xl mx-auto my-20 md:my-24 lg:my-28 xl:my-32 2xl:my-36 px-5">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-10 items-center">
            <div className="space-y-4 md:space-y-6 text-center lg:text-start">
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold">
                Vadlamudi Vamsi
              </h1>

              <p className="text-base sm:text-lg">
                Passionate front-end developer specializing in React.js,
                Next.js, and modern web technologies. Experienced in building
                scalable web applications.
              </p>

              <div className="space-x-4">
                {socialMediaLinks.map(({ name, url }) => (
                  <Button asChild key={name} variant="outline">
                    <Link href={url} target="_blank">
                      {name}
                    </Link>
                  </Button>
                ))}
              </div>

              <div className="inline-flex items-center gap-x-8">
                <div className="inline-flex items-center gap-x-2">
                  <MapPinIcon size={22} fill="red" color="white" />
                  <span className="text-accent-foreground">
                    Vijayawada, India.
                  </span>
                </div>
                <div className="inline-flex items-center gap-x-2">
                  <SquareCheckIcon size={22} fill="green" color="white" />
                  <span className="text-accent-foreground">Open to work.</span>
                </div>
              </div>
            </div>

            <div className="outline-8 outline-accent overflow-hidden rounded-lg h-auto w-60 sm:w-72 md:w-96 lg:w-auto mx-auto">
              <Image
                src={heroImg}
                alt="Vadlamudi Vamsi"
                className="w-full h-full bg-cover"
                priority={true}
              />
            </div>
          </div>
        </section>
      </section>

      <section
        id="about"
        className="flow-root container lg:max-w-4xl mx-auto px-5"
      >
        <div className="my-20 md:my-24 lg:my-28 xl:my-32 2xl:my-36 space-y-10">
          <header className="text-center">
            <motion.h3
              initial={{ x: -100, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
              className="text-base md:text-lg font-medium"
            >
              About Me
            </motion.h3>
            <motion.h2
              initial={{ x: -100, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              viewport={{ once: true }}
              className="text-2xl md:text-4xl font-semibold"
            >
              Here is a{" "}
              <span className="decoration-orange-400 underline">little</span>{" "}
              background:
            </motion.h2>
          </header>

          <div className="text-center space-y-4 lg:space-y-6">
            <motion.p
              initial={{ x: -100, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              viewport={{ once: true }}
              className="text-base lg:text-lg"
            >
              I'm a passionate Front-End Developer specializing in React.js,
              Next.js, and modern web technologies. Experienced in building
              scalable web applications.
            </motion.p>
            <motion.p
              initial={{ x: -100, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              viewport={{ once: true }}
              className="text-base lg:text-lg"
            >
              What I do: I build responsive, high-performance web applications
              using React.js and Next.js, collaborating with teams and staying
              up to date with modern web technologies.
            </motion.p>
            <motion.p
              initial={{ x: -100, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              viewport={{ once: true }}
              className="text-base lg:text-lg"
            >
              When I'm not coding, you can find me exploring new technologies,
              contributing to open-source projects, or spending time with my
              family.
            </motion.p>
          </div>

          <hr className="border-b-border" />

          <div className="max-w-2xl mx-auto flex flex-wrap items-center justify-center gap-20">
            <motion.div
              initial={{ y: 50, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <span className="text-4xl font-bold">8+</span>
              <h3 className="font-medium text-primary">Projects Completed</h3>
            </motion.div>
            <motion.div
              initial={{ y: 50, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <span className="text-4xl font-bold">100%</span>
              <h3 className="font-medium text-primary">Client Satisation</h3>
            </motion.div>
            <motion.div
              initial={{ y: 50, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <span className="text-4xl font-bold">10+</span>
              <h3 className="font-medium text-primary">Technologies</h3>
            </motion.div>
          </div>
        </div>
      </section>

      <hr className="border-b-border" />

      <section
        id="skills"
        className="flow-root container lg:max-w-5xl mx-auto px-5"
      >
        <div className="my-20 md:my-24 lg:my-28 xl:my-32 2xl:my-36">
          <div className="space-y-10">
            <header className="text-center">
              <h2 className="text-2xl md:text-3xl font-semibold">Skills</h2>
              <p className="text-base md:text-lg">
                Technical skills and tools used in daily work.
              </p>
            </header>

            <SkillsCards />
          </div>
        </div>
      </section>

      <hr className="border-b-border" />

      <section
        id="educations"
        className="flow-root container lg:max-w-5xl mx-auto px-5"
      >
        <div className="my-20 md:my-24 lg:my-28 xl:my-32 2xl:my-36 space-y-10">
          <header className="text-center space-y-2">
            <h2 className="text-2xl md:text-3xl font-semibold">Educations</h2>
            <p className="text-accent-foreground">My academic background</p>
          </header>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <EducationCards
              degree="Bachelor of Technology"
              branch="Computer Science and Engineering"
              college="Kalasalingam Univeristy"
              startEndDate="June 2019 - May 2023"
              mark="CGPA: 8.24 / 10"
              index={0}
            />
            <EducationCards
              degree="Diploma"
              branch="Computer Science and Engineering"
              college="JSS Polytechnic for the Differently Abled, Mysore"
              startEndDate="June 2015 - May 2018"
              mark="Percentage: 66%"
              index={1}
            />
            <EducationCards
              degree="SSC (10th Class)"
              branch="English, Maths, Science, Social"
              college="Madonna High School for the Deaf, Vijayawada"
              startEndDate="June 2005 - May 2015"
              mark="CGPA: 8.3 / 10"
              index={2}
            />
          </div>
        </div>
      </section>

      <hr className="border-b-border" />

      <section
        id="projects"
        className="container lg:max-w-7xl mx-auto my-20 md:my-24 lg:my-28 xl:my-32 2xl:my-36 px-5"
      >
        <div className="space-y-10">
          <header className="space-y-2 text-center">
            <h2 className="text-2xl md:text-3xl font-semibold">
              Featured Projects
            </h2>
            <p className="text-accent-foreground">Some of my best work</p>
          </header>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-8">
            <ProjectCards
              topic="web-app"
              title="Sara Design Studio - Interior Design Services"
              description="Sara Design Studios offers premium interior design, architectural services, and 3D visualization for residential and commercial projects."
              techStack={[
                "Next.js",
                "Tailwind CSS",
                "Framer Motion",
                "Shadcn UI",
              ]}
              liveDemoLink="https://saradesignstudios.com/"
              index={0}
            />

            <ProjectCards
              topic="web-app"
              title="AptiTechie - Web Development Services"
              description="Website services. We design, develop and deploy fast, secure websites with SEO optimization and reliable hosting."
              techStack={[
                "Next.js",
                "Tailwind CSS",
                "Framer Motion",
                "Shadcn UI",
              ]}
              liveDemoLink="https://aptitechie.in/"
              index={1}
            />

            <ProjectCards
              topic="web-app"
              title="Food Website"
              description="A food website that offers a variety of recipes, cooking tips, and culinary inspiration for food enthusiasts of all levels."
              techStack={["Next.js", "Tailwind CSS"]}
              liveDemoLink="https://furniture-website.pages.dev/"
              index={2}
            />

            <ProjectCards
              topic="web-app"
              title="Furniture Website"
              description="Furniture website that showcases a wide range of stylish and functional furniture pieces for every room in your home."
              techStack={["React", "Tailwind CSS"]}
              liveDemoLink="https://furniture-website.pages.dev/"
              index={3}
            />

            <ProjectCards
              topic="web-app"
              title="HTML & CSS foundations - Frontend Mentor"
              description="Project that demonstrates the fundamentals of HTML and CSS through practical examples and exercises."
              techStack={["HTML", "CSS"]}
              liveDemoLink="https://blog-preview-card-aea.pages.dev/"
              index={4}
            />
          </div>
        </div>
      </section>

      <hr className="border-b-border" />

      <section
        id="contact"
        className="container lg:max-w-2xl mx-auto my-20 md:my-24 lg:my-28 xl:my-32 2xl:my-36 px-5 space-y-10"
      >
        <header className="text-center space-y-2">
          <h2 className="text-2xl md:text-3xl font-semibold">Get in Touch</h2>
          <p className="text-accent-foreground">
            I'd love to hear from you! Whether you have a question, want to
            discuss a project, or just want to say hello, feel free to reach
            out.
          </p>
        </header>
        <Form action="#" className="space-y-4">
          <div>
            <label htmlFor="name" className="block mb-1 font-medium">
              Name
            </label>
            <Input
              type="text"
              id="name"
              name="name"
              required
              className="w-full"
            />
          </div>
          <div>
            <label htmlFor="email" className="block mb-1 font-medium">
              Email
            </label>
            <Input
              type="email"
              id="email"
              name="email"
              required
              className="w-full"
            />
          </div>
          <div>
            <label htmlFor="message" className="block mb-1 font-medium">
              Message
            </label>
            <Textarea id="message" name="message" required />
          </div>
          <Button type="submit" className="w-full h-14">
            Send Message
          </Button>
        </Form>
      </section>
    </div>
  );
}
