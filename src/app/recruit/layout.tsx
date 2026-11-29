import type { Metadata } from "next";
import React from "react";

export const metadata: Metadata = {
  title: "Recruitment | AutoVIT - VIT Chennai",
  description:
    "Apply to join AutoVIT, VIT Chennai's robotics and automation club, across Technical, Management, and Social Media domains.",
  openGraph: {
    title: "Recruitment | AutoVIT - VIT Chennai",
    description:
      "Apply to join AutoVIT, VIT Chennai's robotics and automation club, across Technical, Management, and Social Media domains.",
    url: "/recruit",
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
    title: "Recruitment | AutoVIT - VIT Chennai",
    description:
      "Apply to join AutoVIT, VIT Chennai's robotics and automation club, across Technical, Management, and Social Media domains.",
    images: ["/autovit-logo.jpeg"],
  },
};

export default function RecruitLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
