import { useGSAP } from "@gsap/react"
import gsap from "gsap"
import { SplitText } from "gsap/all";

gsap.registerPlugin(useGSAP, SplitText);
export default function WorkshopText() {
    useGSAP(() => {

        const compTitle = SplitText.create('#workshop-title', { type: "chars", })
        const compDesc = SplitText.create('#workshop-desc', { type: "words", })
        const timeline1 = gsap.timeline({
            paused: true,
            scrollTrigger: {
                markers: false,
                scrub: true,
                trigger: "#workshop-section",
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
            ).to({}, { duration: 0.1 }
            ).to('.workshopstuff',
                {
                    scale: 4,
                    autoAlpha: 0,
                    duration: 1,
                },
            )

    }, [])

    return (
        <div className="absolute h-screen w-screen flex items-start justify-between flex-col workshopstuff top-0 left-0 p-4 md:p-8">
            <p id='workshop-desc' className="font-stack-sans-text text-xl md:text-2xl w-full md:w-1/2 text-white">
            Step into focused, hands-on learning experiences that introduce you to cutting-edge technologies and creative problem-solving approaches.<br />
            These workshops are built to inspire, upskill, and spark new ideas.
            </p>
        </div>
    )
}

