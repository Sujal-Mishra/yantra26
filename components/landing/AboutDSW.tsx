import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import Image from "next/image";

gsap.registerPlugin(useGSAP);

export default function AboutDSW() {
    useGSAP(() => {
        const tl = gsap.timeline({
            paused: true,
            scrollTrigger: {
                trigger: "#aboutdsw-section",
                markers: false,
                scrub: true,
            }
        })

        tl
            .from('.aboutdswstuff',
                {
                    scale: 0.95,
                    filter: "blur(8px)",
                    autoAlpha: 0,
                    duration: 0.2,
                }
            )
            .to({}, { duration: 1 })
            .to('.aboutdswstuff',
                {
                    scale: 0.95,
                    filter: "blur(8px)",
                    autoAlpha: 0,
                    duration: 0.2,
                }
            )
    }, [])

    return (
        <div className="aboutdswstuff absolute h-screen w-screen top-0 left-0 font-stack-sans-text">
            <div className="grid grid-cols-1 md:grid-cols-25 md:grid-rows-10 w-full h-screen bg-ajb-background-light *:border-ajb-accent/20">
                <div className="border-r row-span-2 md:row-span-1"></div>
                <div className="border-r col-span-23 row-span-2 md:row-span-1"></div>
                <div className="border-r row-span-2 md:row-span-1"></div>

                <div className="md:block hidden border-r border-y row-span-8"></div>
                <div className="border-r border-y row-span-6 md:row-span-8 col-span-25 md:col-span-23 p-2 md:py-4 md:px-8">
                    <div className="bg-primary-s/20 size-full rounded-3xl *:rounded-3xl p-4 border border-ajb-accent">
                        <div className="size-full bg-white flex flex-col justify-between overflow-hidden border border-ajb-accent">
                            <div className="flex p-4 md:p-8 items-start gap-2 md:gap-10">
                                <Image
                                    src={"svgs/aboutdsw.svg"}
                                    alt="about"
                                    width={80}
                                    height={80}
                                    className="size-10 md:size-20"
                                />
                                <div className="flex flex-col h-full gap-4">
                                    <h4 className="text-2xl md:text-5xl font-medium text-ajb-accent">About DSW</h4>
                                    <p className="text-lg md:text-2xl/loose w-full md:w-4/5">The Department of Student Welfare (DSW) at VIT focuses on enhancing student well-being and campus life. It supports student activities, clubs, discipline, and grievance redressal, ensuring a safe, inclusive, and positive environment for holistic development.</p>
                                </div>
                            </div>
                            <div className="font-ibm-plex-mono font-medium text-ajb-background uppercase w-full border-t border-ajb-accent/20 bg-linear-to-b from-ajb-primary/10 to-white p-6">
                                Learn more about DSW &gt;&gt;&gt;
                            </div>
                        </div>
                    </div>
                </div>
                <div className="md:block hidden border-r border-y row-span-8"></div>

                <div className="border-r row-span-2 md:row-span-1"></div>
                <div className="border-r col-span-23 row-span-2 md:row-span-1"></div>
                <div className="border-r row-span-2 md:row-span-1"></div>
            </div>
        </div>
    )
}

