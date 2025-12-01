import {
  BriefcaseBusinessIcon,
  CodeXmlIcon,
  GraduationCapIcon,
  HomeIcon,
  MailIcon,
  UserIcon,
} from "lucide-react";
import type React from "react";
import { FloatingDock } from "./ui/floating-dock";

function Header() {
  const links: { title: string; icon: React.ReactNode; href: string }[] = [
    { title: "Home", icon: <HomeIcon />, href: "/" },
    { title: "About", icon: <UserIcon />, href: "#about" },
    { title: "Skills", icon: <CodeXmlIcon />, href: "#skills" },
    { title: "Educations", icon: <GraduationCapIcon />, href: "#educations" },
    { title: "Projects", icon: <BriefcaseBusinessIcon />, href: "#projects" },
    { title: "Contact", icon: <MailIcon />, href: "#contact" },
  ];
  return (
    <header className="fixed bottom-5 inset-x-0 sm:px-0 z-50">
      <div className="flex items-center justify-center w-full relative">
        <FloatingDock mobileClassName="translate-y-20" items={links} />
      </div>
    </header>
  );
}

export default Header;
