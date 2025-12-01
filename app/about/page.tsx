"use client";

import { useEffect } from "react";

export default function AboutPage() {
  useEffect(() => {
    document.title = "About - Vamsi Portfolio";
  }, []);
  return <div>AboutPage</div>;
}
