import type { Metadata } from "next";
import React from "react";

export const metadata: Metadata = {
  title: "Recruitment Quiz | AutoVIT - VIT Chennai",
  description:
    "Complete the AutoVIT VIT Chennai recruitment assessment quiz for Technical, Management, and Social Media applicants.",
  openGraph: {
    title: "Recruitment Quiz | AutoVIT - VIT Chennai",
    description:
      "Complete the AutoVIT VIT Chennai recruitment assessment quiz for Technical, Management, and Social Media applicants.",
    url: "/quiz",
    siteName: "AutoVIT",
    images: [
      {
        url: "/autovit-logo.jpeg",
        width: 512,
        height: 512,
        alt: "AutoVIT Logo",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Recruitment Quiz | AutoVIT - VIT Chennai",
    description:
      "Complete the AutoVIT VIT Chennai recruitment assessment quiz for Technical, Management, and Social Media applicants.",
    images: ["/autovit-logo.jpeg"],
  },
};

export default function QuizLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
