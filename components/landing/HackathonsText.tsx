import { useGSAP } from "@gsap/react"
import gsap from "gsap"
import { SplitText } from "gsap/all";

gsap.registerPlugin(useGSAP, SplitText);
export default function HackathonsText() {
    useGSAP(() => {

        const compTitle = SplitText.create('#hackathons-title', { type: "chars", })
        const compDesc = SplitText.create('#hackathons-desc', { type: "words", })
        const timeline1 = gsap.timeline({
            paused: true,
            scrollTrigger: {
                markers: false,
                scrub: true,
                trigger: "#hackathon-section",
                start: "bottom bottom",
                end: "bottom top",
            }
        })

        timeline1
            .fromTo(compTitle.chars,
                {
                    yPercent: "-10",
                    filter: "blur(8px)",
                    alpha: 0
                },
                {
                    yPercent: "0",
                    duration: 0.5,
                    alpha: 1,
                    filter: "blur(0px)",
                    stagger: {
                        amount: 1,
                    },
                },
            ).from(compDesc.words,
                {
                    xPercent: "-100",
                    duration: 0.5,
                    autoAlpha: 0,
                    filter: "blur(8px)",
                    stagger: {
                        amount: 1,
                    },
                }, "<"
            ).to({}, { duration: 0.5 }
            ).to('#hackathonstuff',
                {
                    scale: 2,
                    filter: "blur(8px)",
                    autoAlpha:0,
                    duration: 0.5,
                }
            )

    }, [])

    return (
        <div id="hackathonstuff" className="absolute h-screen w-screen flex items-end justify-between flex-col hackathonsstuff top-0 left-0 p-4 md:p-8">
            <p id='hackathons-desc' className="font-stack-sans-text text-xl md:text-2xl w-full md:w-1/2 text-white">
                A playground for innovators, hackathons push participants to experiment, collaborate, and build meaningful tech solutions — all within an intense, time-bound experience.
            </p>
        </div>
    )
}

