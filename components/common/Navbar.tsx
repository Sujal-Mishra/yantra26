"use client";
import { ActiveSectionContextProvider } from "@/contexts/ActiveSectionContext";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { LuText } from "react-icons/lu";

gsap.registerPlugin(useGSAP);

export default function Navbar() {
    return (
        <ActiveSectionContextProvider>
            <NavbarBody />
        </ActiveSectionContextProvider>
    )
}

function NavbarBody() {

    useGSAP(() => {
        gsap.fromTo('.lenavbar',
            {
                color: "white",
                stroke: "white",
                borderColor: "white",
            },
            {
                color: "#000000",
                stroke: "#000000",
                borderColor: "#000000",
                duration: 0.2,
                paused: true,
                scrollTrigger: {
                    trigger: "#hero-about-transition-section",
                    start: "top bottom",
                    end: "bottom top",
                    markers: false,
                    scrub: true,
                }
            })

        gsap.to('.lenavbar',
            {
                color: "white",
                stroke: "white",
                borderColor: "white",
                duration: 0.2,
                paused: true,
                scrollTrigger: {
                    trigger: "#workshop-section",
                    start: "top bottom",
                    end: "bottom top",
                    markers: false,
                    scrub: true,
                }
            })
    }, [])

    const [isExpanded, setIsExpanded] = useState(false);

    useEffect(() => {
        if (isExpanded) {
            gsap.to('.lemenu',
                {
                    y: 0,
                    opacity:1,
                    duration: 0.15,
                    ease:"circ.in"
                }
            )
        } else {
            gsap.to('.lemenu',
                {
                    y: '-100%',
                    opacity:0,
                    duration: 0.15,
                    ease:"circ.out"
                },
            )
        }
    }, [isExpanded])


    return (
        <>
            <button
                onClick={() => setIsExpanded(prev => !prev)}
                className="z-20 fixed top-0 right-0 w-fit p-4 bg-black/10 backdrop-blur-sm rounded-bl-2xl border border-primary-s text-primary-s
                hover:cursor-pointer hover:bg-black/20 transition-all"
            >
                <LuText size={24} />
            </button>
            <div className="lemenu fixed top-0 -translate-y-full left-1/2 -translate-x-1/2 w-screen h-screen bg-black/80 backdrop-blur-md z-10
                border border-primary-s overflow-hidden">
                <div className="relative w-full h-full flex flex-col justify-end">
                    <div className="grid grid-cols-25 h-full">
                        <div className="border-r border-primary-s col-span-2"></div>
                        <div className="col-span-21 flex flex-col font-hexaframe transition-colors text-5xl md:text-7xl">
                            <Link
                                href={"/"}
                                onClick={() => setIsExpanded(prev => !prev)}
                                className="p-8 text-primary-s  font-bold  w-full hover:text-black hover:bg-primary-s transition-colors"
                            >
                                HOME
                            </Link>
                            <Link
                                href={"/events"}
                                onClick={() => setIsExpanded(prev => !prev)}
                                className="p-8 text-primary-s font-bold hover:text-black hover:bg-primary-s transition-colors"
                            >
                                EVENTS
                            </Link>
                            <Link
                                href={"/faq"}
                                onClick={() => setIsExpanded(prev => !prev)}
                                className="p-8 text-primary-s font-bold hover:text-black hover:bg-primary-s transition-colors"
                            >
                                FAQ
                            </Link>
                        </div>
                        <div className="border-l border-primary-s col-span-2"></div>
                    </div>
                    <div className="flex justify-center items-center w-full border-t border-t-primary-s">
                        <Image 
                            src="/svgs/Logo.svg"
                            alt="Logo"
                            height={200}
                            width={200}
                            className="w-1/4 md:w-1/6"
                        />
                    </div>
                </div>
            </div>
        </>
    );

}
