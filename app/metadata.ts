// metadata.ts
import { Metadata } from "next";
import { URL } from "url";

const siteName = "Mike Machage";
const siteDescription = "Mike Machage is a software engineer based in Nairobi,Kenya specializing in Go, Google Cloud, distributed systems, and modern full-stack web development.";
const siteUrl = "https://mikemachage.vercel.app";

export const metadata: Metadata = {
    title: {
        default: `${siteName} | Software Engineer | Go, Cloud & Distributed Systems`,
        template: `%s | ${siteName}`,
    },
    description: siteDescription,
    applicationName: siteName,
    authors: [{ name: siteName, url: siteUrl }],
    creator: siteName,
    publisher: siteName,
    keywords: [
        "Mike Machage",
        "Mike Machage Kenya",
        "Software Engineer Kenya",
        "Go Developer Kenya",
        "Google Cloud Engineer",
        "Distributed Systems Engineer",
        "Backend Developer Kenya",
        "Full Stack Developer Kenya",
        "Next.js Developer",
        "TypeScript Developer",
        "Portfolio",
    ],
    openGraph: {
        title: `${siteName} | Software Engineer | Go, Cloud & Distributed Systems`,
        description: siteDescription,
        type: "website",
        url: siteUrl,
        siteName: siteName,
        locale: "en_US",
        images: [
            {
                url: `${siteUrl}/rportfolio.jpg`,
                width: 1200,
                height: 630,
                alt: `${siteName} | Software Engineer`
            }
        ]
    },
    twitter: {
        card: "summary_large_image",
        site: "@SerMachage",
        creator: "@SerMachage",
        title: `${siteName} | Software Engineer`,
        description: siteDescription,
        images: [`${siteUrl}/rportfolio.jpg`]
    },
    alternates: {
        canonical: siteUrl,
    },
    metadataBase: new URL(siteUrl),
    robots: {
        index: true,
        follow: true,
        googleBot: {
            index: true,
            follow: true,
            "max-video-preview": -1,
            "max-image-preview": "large",
            "max-snippet": -1,
        },
    },
    manifest: "/site.webmanifest",
    icons: {
        icon: [
            { url: "/favicon.png" },
            { url: "/favicon.png", sizes: "16x16", type: "image/png" },
            { url: "/favicon.png", sizes: "32x32", type: "image/png" }
        ],
        apple: [
            { url: "/apple-touch-icon.png" }
        ]
    },
    other: {
        "msapplication-TileColor": "#0f172a",
        "theme-color": "#0f172a"
    }
};