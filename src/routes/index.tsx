import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Loader } from "@/components/portfolio/Loader";
import { Portfolio } from "@/components/portfolio/Portfolio";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Pritika V — AI Enthusiast & Web Developer" },
      {
        name: "description",
        content:
          "Portfolio of Pritika V — Computer Science with AI student, web developer and future AI engineer building intelligent digital experiences.",
      },
      { property: "og:title", content: "Pritika V — AI Enthusiast & Web Developer" },
      {
        property: "og:description",
        content:
          "Computer Science with AI student building intelligent, modern web experiences.",
      },
      { property: "og:type", content: "website" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: Index,
});

function Index() {
  const [loaded, setLoaded] = useState(false);
  return (
    <>
      {!loaded && <Loader onDone={() => setLoaded(true)} />}
      <Portfolio />
    </>
  );
}
