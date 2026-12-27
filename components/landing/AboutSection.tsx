import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import Image from "next/image";

gsap.registerPlugin(useGSAP);
export default function AboutSection() {

    useGSAP(() => {
        gsap.fromTo('.leabout',
            {
                opacity: 0,
                filter: "blur(8px)",
                scale: 0.95,
            },
            {
                opacity: 1,
                filter: "blur(0px)",
                scale: 1,
                scrollTrigger: {
                    trigger: "#about-section",
                    start: "top bottom",
                    end: "top center+=200",
                    scrub: true,
                    markers: false,
                    id: 'enter-anim',
                }
            }
        )
        gsap.fromTo('.leabout',
            {
                opacity: 1,
                filter: "blur(0px)",
                scale: 1,
            },
            {
                opacity: 0,
                filter: "blur(8px)",
                scale: 0.95,
                scrollTrigger: {
                    trigger: "#about-section",
                    start: "bottom center-=200",
                    end: "bottom top",
                    scrub: true,
                    markers: false,
                    id: 'exit-anim',
                }
            }
        )
    }, [])

    return (
        <div className="leabout absolute flex items-center justify-center top-0 left-0 h-screen w-screen z-10 ">
            <div className="hidden md:grid size-5/6 grid-cols-6 grid-rows-7 gap-4 **:rounded-3xl font-stack-sans-text">
                <div className="flex flex-col gap-4 row-span-4 col-span-2 ">
                    <div className="bg-primary-s/20 size-full p-2 border border-primary-s">
                        <div className="bg-white size-full flex flex-col items-center justify-center gap-2 border-2 border-ajb-accent/40">
                            <span className="text-5xl">
                                55+
                            </span>
                            <span className="text-3xl font-extralight text-ajb-primary">
                                Events
                            </span>
                        </div>
                    </div>
                    <div className="bg-primary-s/20 size-full p-2 border border-primary-s">
                        <div className="bg-white size-full flex flex-col items-center justify-center gap-2 border-2 border-ajb-accent/40">
                            <span className="text-5xl">
                                4000+
                            </span>
                            <span className="text-3xl font-extralight text-ajb-primary">
                                Participants
                            </span>
                        </div>
                    </div>
                </div>
                <div className="bg-primary-s/20 row-span-4 col-span-4 p-2 border border-primary-s">
                    <div className="bg-white size-full relative p-4 overflow-hidden border-2 border-primary-s/40">
                        <h3 className="text-xl font-ibm-plex-mono text-ajb-secondary">
                            ABOUT
                        </h3>
                        <h1 className="text-6xl font-light text-ajb-accent">Yantra 2026</h1>
                        <p className="font-light font-stack-sans-text w-3/4 text-lg text-ajb-background">
                            The Yantra 2026 committee at VIT is dedicated to improving student life and event experiences. We support tech events, workshops, and cultural activities, fostering a secure and welcoming atmosphere for comprehensive growth.
                        </p>
                        <Image
                            src="/svgs/AboutWhy.svg"
                            alt="Y"
                            height={200}
                            width={200}
                            className="scale-200 absolute right-0 translate-x-10 translate-y-0 bottom-0 opacity-40"
                        />
                    </div>
                </div>
                <div className="bg-primary-s/20 flex flex-col gap-4 row-span-3 col-span-3 p-2 border border-primary-s overflow-hidden">
                    <div className="relative bg-white size-full p-4 overflow-hidden border-2 border-primary-s/40">
                        <h3 className="text-xl font-ibm-plex-mono uppercase text-ajb-secondary">
                            Prizes
                        </h3>
                        <h2 className="text-2xl text-ajb-accent font-light">Largest Prize Pool</h2>
                        <p className="font-light w-1/2 text-lg text-ajb-background">
                            Join the thrilling competition for the largest prize pool on campus! This is your chance to showcase your skills in Yantra Hack
                        </p>
                        <Image
                            src="/svgs/rup.svg"
                            alt="rupee"
                            height={200}
                            width={200}
                            className="absolute right-0 top-0 -translate-y-1/2 translate-x-3/4 scale-300"
                        />
                    </div>
                </div>
                <div className="bg-primary-s/20 row-span-3 col-span-3 p-2 border border-primary-s">
                    <div className="relative bg-white size-full justify-between p-4 border-2 border-primary-s/40 overflow-hidden">
                        <h3 className="text-xl font-ibm-plex-mono uppercase text-ajb-secondary">
                            Theme
                        </h3>
                        <h2 className="text-2xl text-ajb-accent font-light">WEB3 for Social Responsibility</h2>
                        <p className="font-light w-1/2 text-lg text-ajb-background">
                            Harness blockchain and DAOs for transparent, verifiable donations and community-led impact—empowering real change for people and the planet!
                        </p>
                        <Image
                            src="/svgs/key.svg"
                            alt="rupee"
                            height={200}
                            width={200}
                            className="absolute right-0 top-0 translate-x-1/4 scale-200"
                        />
                    </div>
                </div>
            </div>
            <div className="md:hidden grid size-5/6 grid-cols-4 grid-rows-5 gap-4 **:rounded-3xl font-stack-sans-text">
                <div className="bg-primary-s/20 row-span-3 col-span-4 p-2 border border-primary-s">
                    <div className="bg-white size-full relative p-4 overflow-hidden border-2 border-primary-s/40">
                        <h3 className="text-xl font-ibm-plex-mono text-ajb-secondary">
                            ABOUT
                        </h3>
                        <h1 className="text-4xl font-light text-ajb-accent">Yantra 2026</h1>
                        <p className="relative z-10 font-light font-stack-sans-text w-full text-sm text-ajb-background">
                            The Yantra 2026 committee at VIT is dedicated to improving student life and event experiences. We support tech events, workshops, and cultural activities, fostering a secure and welcoming atmosphere for comprehensive growth.
                        </p>
                        <Image
                            src="/svgs/AboutWhy.svg"
                            alt="Y"
                            height={200}
                            width={200}
                            className="scale-200 absolute right-0 translate-x-10 translate-y-0 bottom-0 opacity-40"
                        />
                    </div>
                </div>
                <div className="bg-primary-s/20 flex flex-col row-span-2 col-span-4 gap-4 p-2 border border-primary-s overflow-hidden">
                    <div className="relative bg-white size-full p-4 overflow-hidden border-2 border-primary-s/40">
                        <h3 className="relative z-10 text-xl font-ibm-plex-mono uppercase text-ajb-secondary">
                            Prizes
                        </h3>
                        <h2 className="relative z-10 text-xl text-ajb-accent font-light">Largest Prize Pool</h2>
                        <p className="relative z-10 font-light w-full text-sm text-ajb-background">
                            Join the thrilling competition for the largest prize pool on campus! This is your chance to showcase your skills in Yantra Hack
                        </p>
                        <Image
                            src="/svgs/rup.svg"
                            alt="rupee"
                            height={200}
                            width={200}
                            className="absolute right-0 top-0 -translate-y-1/2 translate-x-3/4 scale-200"
                        />
                    </div>
                </div>
                <div className="bg-primary-s/20 p-2 border row-span-2 col-span-4 border-primary-s">
                    <div className="relative bg-white size-full justify-between p-4 border-2 border-primary-s/40 overflow-hidden">
                        <h3 className="relative z-10 text-xl font-ibm-plex-mono uppercase text-ajb-secondary">
                            Theme
                        </h3>
                        <h2 className="relative z-10 text-xl text-ajb-accent font-light">WEB3 for Social Responsibility</h2>
                        <p className="relative z-10 font-light w-full text-sm text-ajb-background">
                            Harness blockchain and DAOs for transparent, verifiable donations and community-led impact—empowering real change for people and the planet!
                        </p>
                        <Image
                            src="/svgs/key.svg"
                            alt="rupee"
                            height={200}
                            width={200}
                            className="absolute right-0 top-0 translate-x-1/4 scale-200 z-0"
                        />
                    </div>
                </div>
            </div>
        </div>
    )
}

