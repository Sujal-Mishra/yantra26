'use client';
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import Link from "next/link";
import { useRef, useState, useLayoutEffect } from "react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export default function TimelineSection({ id = "timeline-section" }) {
    const dayContentHolderRef = useRef<HTMLDivElement>(null);
    const [currentDay, setCurrentDay] = useState(0);
    const cdRef = useRef<HTMLImageElement>(null);

    useLayoutEffect(() => {
        if (dayContentHolderRef.current) {
            gsap.set(dayContentHolderRef.current, { clearProps: "all" });
        }
    }, [currentDay]);

    useGSAP(() => {
        const tl = gsap.timeline({
            paused: true,
            scrollTrigger: {
                trigger: `#${id}`,
                start: "top bottom",
                end: "bottom top",
                scrub: 1,
                onUpdate: (self) => {
                    const progress = self.progress;
                    if (progress < 0.3) setCurrentDay(0);
                    else if (progress < 0.7) setCurrentDay(1);
                    else setCurrentDay(2);
                }
            }
        });

        tl.fromTo(`#${id}`,
            {
                opacity: 0,
            },
            {
                opacity: 1,
                duration:0.2,
            }).to(dayContentHolderRef, {
                duration: 0.5
            },0)
            .addLabel("day2", 0.3)
            .to(dayContentHolderRef, {
                duration: 0.4
            })
            .addLabel("day3", 0.7)
            .to(dayContentHolderRef, {
                duration: 0.3
            })
            .addLabel("end", 1)
            .to(".letimelinesection", {
                // className: "translate-x-2 letimelinesection font-stack-sans-text absolute top-0 left-0 w-full h-full z-10 motion-scale-in-95 motion-opacity-in",
                y: '-70dvh',
                duration: 0.2,
            }, "end");

        return () => {
            tl.scrollTrigger?.kill();
        };
    }, []);

    useGSAP(() => {
        if (!cdRef.current) return console.warn('CD ref missing!');

        gsap.timeline({
            scrollTrigger: {
                trigger: `#${id}`,
                start: "top bottom",
                end: "bottom top",
                scrub: 1
            }
        }).to(cdRef.current, {
            rotation: '10000%',
            ease: "none"
        });
    }, { scope: cdRef, dependencies: [] });

    return (
        <div id={id} className="letimelinesection absolute top-0 left-0 w-full h-fit z-10 bg-ajb-background-light">
            <div className="grid grid-cols-1 md:grid-cols-25 grid-rows-10 w-full h-screen *:border-ajb-accent/20">
                <div className="hidden md:block border-r border-b border-dull-purple/20 shadow-[inset_-2px_0_2px_rgba(255,255,255,0.35)]"></div>
                <div className="border-r border-b border-dull-purple/20 shadow-[inset_-2px_0_2px_rgba(255,255,255,0.35)] col-span-8"></div>
                <div className="hidden md:block border-r border-b border-dull-purple/20 shadow-[inset_-2px_0_2px_rgba(255,255,255,0.35)] col-span-16"></div>

                <div className="hidden md:block row-span-8 border-r border-dull-purple/20 shadow-[inset_-2px_2px_2px_rgba(255,255,255,0.35)]"></div>
                <div
                    ref={dayContentHolderRef}
                    className="col-span-8 font-stack-sans-text row-span-8 border-r border-dull-purple/20 shadow-[inset_-2px_2px_2px_rgba(255,255,255,0.35)] p-8 overflow-hidden"
                >
                    <DayContent day={currentDay} />
                </div>
                <div className="hidden md:block p-4 relative col-span-16 row-span-8 border-r h-full w-full border-dull-purple/20 shadow-[inset_-2px_2px_2px_rgba(255,255,255,0.35)]">
                    <Image
                        id='cd'
                        ref={cdRef}
                        src={'/svgs/CD.svg'}
                        alt="cd"
                        width={200}
                        height={200}
                        className="h-full w-full object-contain"
                    />
                    <Image
                        src={'/svgs/CDPin.svg'}
                        alt="cdpin"
                        width={50}
                        height={50}
                        className="absolute right-0 top-3 z-50 scale-66 h-full w-fit origin-right"
                    />
                </div>

                <div className="hidden md:block border-r border-t border-dull-purple/20 shadow-[inset_-2px_2px_2px_rgba(255,255,255,0.35)]"></div>
                <div className="border-r border-t border-dull-purple/20 shadow-[inset_-2px_2px_2px_rgba(255,255,255,0.35)] col-span-8"></div>
                <div className="hidden md:block border-r border-t border-dull-purple/20 shadow-[inset_-2px_2px_2px_rgba(255,255,255,0.35)] col-span-16"></div>
            </div>
            <div className="border-b h-[70dvh] font-ibm-plex-mono *:border-ajb-accent/20 grid grid-cols-1 md:grid-cols-25 grid-rows-10 w-full relative">
                <div className="hidden md:block border-r border-b border-dull-purple/20 shadow-[inset_-2px_0_2px_rgba(255,255,255,0.35)]"></div>
                <div className="border-r border-b border-dull-purple/20 shadow-[inset_-2px_0_2px_rgba(255,255,255,0.35)] col-span-23"></div>
                <div className="hidden md:block border-r border-b border-dull-purple/20 shadow-[inset_-2px_0_2px_rgba(255,255,255,0.35)]"></div>

                <div className="hidden md:block row-span-6 border-r border-dull-purple/20 shadow-[inset_-2px_2px_2px_rgba(255,255,255,0.35)]"></div>
                <div className="col-span-23 row-span-6 border-r border-dull-purple/20 shadow-[inset_-2px_2px_2px_rgba(255,255,255,0.35)] p-8 
                    overflow-hidden flex flex-col w-full h-full gap-8">
                    <div className="w-full font-medium flex justify-center items-center gap-12 uppercase md:text-xl text-ajb-secondary">
                        <Link href={"#"} className="hover:before:-translate-1 before:transition-all after:transition-all hover:after:translate-1 hover:scale-105 transition-all pointy-corners before:size-2 after:size-2 size-fit relative border-ajb-secondary py-1 px-2">Link 1</Link>
                        <Link href={"#"} className="hover:before:-translate-1 before:transition-all after:transition-all hover:after:translate-1 hover:scale-105 transition-all pointy-corners before:size-2 after:size-2 size-fit relative border-ajb-secondary py-1 px-2">Link 1</Link>
                        <Link href={"#"} className="hover:before:-translate-1 before:transition-all after:transition-all hover:after:translate-1 hover:scale-105 transition-all pointy-corners before:size-2 after:size-2 size-fit relative border-ajb-secondary py-1 px-2">Link 1</Link>
                    </div>
                    <div className="w-full flex flex-wrap justify-center items-center gap-12 uppercase text-xl text-ajb-secondary/40">
                        <span>
                            SOCIALS
                        </span>
                        <span>
                            SOCIALS
                        </span>
                        <span>
                            SOCIALS
                        </span>
                        <span>
                            SOCIALS
                        </span>
                        <span>
                            SOCIALS
                        </span>
                        <span>
                            SOCIALS
                        </span>
                    </div>
                    <Image
                        src="/svgs/Logo.svg"
                        alt="logo"
                        height={200}
                        width={200}
                        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full"
                    />
                </div>
                <div className="hidden md:block p-4 relative row-span-6 border-r h-full w-full border-dull-purple/20 shadow-[inset_-2px_2px_2px_rgba(255,255,255,0.35)]"> </div>

                <div className="hidden md:block border-r border-t border-dull-purple/20 shadow-[inset_-2px_2px_2px_rgba(255,255,255,0.35)] row-span-3"></div>
                <div className="border-r border-t border-dull-purple/20 shadow-[inset_-2px_2px_2px_rgba(255,255,255,0.35)] col-span-23 row-span-3"></div>
                <div className="hidden md:block border-r border-t border-dull-purple/20 shadow-[inset_-2px_2px_2px_rgba(255,255,255,0.35)] row-span-3"></div>
            </div>
        </div>
    );
}

type DayContentType = {
    title: string,
    events: EventType[]
}

type EventType = {
    start: string,
    end: string,
    name: string,
    desc: string,
}

function DayContent({ day }: { day: number }) {
    const days: DayContentType[] = [
        {
            title: "Day 1",
            events: [
                { start: "12:00", end: "2:00", name: "Event Name", desc: "Short Description About The Event" },
                { start: "3:00", end: "5:00", name: "Event Name 2", desc: "Another great event" },
                { start: "6:00", end: "8:00", name: "Event Name 3", desc: "Final event of day 1" }
            ]
        },
        {
            title: "Day 2",
            events: [
                { start: "9:00", end: "11:00", name: "Workshop A", desc: "Hands-on workshop" },
                { start: "1:00", end: "3:00", name: "Workshop B", desc: "Advanced techniques" }
            ]
        },
        {
            title: "Day 3",
            events: [
                { start: "10:00", end: "12:00", name: "Keynote", desc: "Main keynote address" },
                { start: "2:00", end: "4:00", name: "Closing", desc: "Conference closing" }
            ]
        }
    ];

    const dayData = days[day] || days[0];

    return (
        <div className="w-full h-full flex flex-col gap-6 justify-start items-start overflow-y-auto">
            <h2 className="text-5xl text-ajb-secondary relative p-2 w-fit border-ajb-secondary pointy-corners before:size-5 after:size-5">
                {dayData.title}
            </h2>
            {dayData.events.map((event, i) => (
                <DaySlot
                    key={`${day}-${i}`}
                    startTime={event.start}
                    endTime={event.end}
                    eventName={event.name}
                    description={event.desc}
                />
            ))}
        </div>
    );
}

function DaySlot({ startTime, endTime, eventName, description }: {
    startTime: string;
    endTime: string;
    eventName: string;
    description: string;
}) {
    return (
        <div className="text-ajb-accent/60 bg-white rounded-[10px] py-3 px-5 w-full border border-ajb-accent/35 shadow-sm hover:shadow-md motion-translate-y-in motion-blur-in transition-all duration-200">
            <h5 className="font-medium text-2xl">{startTime}-{endTime} - {eventName}</h5>
            <p className="font-light text-xl text-ajb-secondary">{description}</p>
        </div>
    );
}

