import type { Metadata } from "next";
import "./globals.css";
import localFont from "next/font/local"
import Navbar from "@/components/common/Navbar";
import { useGSAP } from "@gsap/react";
import { ActiveSectionContextProvider, useActiveSection } from "@/contexts/ActiveSectionContext";


const hexaframeCf = localFont({
    variable: "--font-hexaframe-cf",
    src: '../public/fonts/HexaframeCF-Bold.ttf'
})

const ibmPlexMono = localFont({
    variable: "--font-ibm-plex-mono",
    src: [
        {
            path: './fonts/IBM_Plex_Mono/IBMPlexMono-Thin.ttf',
            weight: '100',
            style: 'normal'
        },
        {
            path: './fonts/IBM_Plex_Mono/IBMPlexMono-ThinItalic.ttf',
            weight: '100',
            style: 'italic'
        },
        {
            path: './fonts/IBM_Plex_Mono/IBMPlexMono-ExtraLight.ttf',
            weight: '200',
            style: 'normal'
        },
        {
            path: './fonts/IBM_Plex_Mono/IBMPlexMono-ExtraLightItalic.ttf',
            weight: '200',
            style: 'italic'
        },
        {
            path: './fonts/IBM_Plex_Mono/IBMPlexMono-Light.ttf',
            weight: '300',
            style: 'normal'
        },
        {
            path: './fonts/IBM_Plex_Mono/IBMPlexMono-LightItalic.ttf',
            weight: '300',
            style: 'italic'
        },
        {
            path: './fonts/IBM_Plex_Mono/IBMPlexMono-Regular.ttf',
            weight: '400',
            style: 'normal'
        },
        {
            path: './fonts/IBM_Plex_Mono/IBMPlexMono-Italic.ttf',
            weight: '400',
            style: 'italic'
        },
        {
            path: './fonts/IBM_Plex_Mono/IBMPlexMono-Medium.ttf',
            weight: '500',
            style: 'normal'
        },
        {
            path: './fonts/IBM_Plex_Mono/IBMPlexMono-MediumItalic.ttf',
            weight: '500',
            style: 'italic'
        },
        {
            path: './fonts/IBM_Plex_Mono/IBMPlexMono-SemiBold.ttf',
            weight: '600',
            style: 'normal'
        },
        {
            path: './fonts/IBM_Plex_Mono/IBMPlexMono-SemiBoldItalic.ttf',
            weight: '600',
            style: 'italic'
        },
        {
            path: './fonts/IBM_Plex_Mono/IBMPlexMono-Bold.ttf',
            weight: '700',
            style: 'normal'
        },
        {
            path: './fonts/IBM_Plex_Mono/IBMPlexMono-BoldItalic.ttf',
            weight: '700',
            style: 'italic'
        }
    ]
})

const stackSansText = localFont({
    variable: "--font-stack-sans-text",
    src: './fonts/Stack_Sans_Text/StackSansText-VariableFont_wght.ttf'
})

export const metadata: Metadata = {
    title: "Yantra",
    description: "Website for Yantra Tech Fest By Varshith and Co",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {

    return (
        <html lang="en">
            <body
                className={`${hexaframeCf.variable
                    } ${ibmPlexMono.variable
                    } ${stackSansText.variable
                    } antialiased`}
            >
                {/* <Navbar /> */}
                {children}
            </body>
        </html>
    );
}
