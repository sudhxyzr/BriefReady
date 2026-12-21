
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
    title: "BriefReady | Project Brief Builder",
    description: "Turn client requests into clear project requirements.",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en">
            <body>{children}</body>
        </html>
    );
}
