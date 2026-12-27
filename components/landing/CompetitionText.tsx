import { useGSAP } from "@gsap/react"
import gsap from "gsap"
import { SplitText } from "gsap/all";

gsap.registerPlugin(useGSAP, SplitText);
export default function CompetitionText() {
    useGSAP(() => {

        const compTitle = SplitText.create('#competitions-title', { type: "chars", })
        const compDesc = SplitText.create('#competitions-desc', { type: "words", })
        const timeline1 = gsap.timeline({
            paused: true,
            scrollTrigger: {
                markers: false,
                scrub: true,
                trigger: "#events-section",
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
                    xPercent: "100",
                    duration: 0.5,
                    autoAlpha: 0,
                    filter: "blur(8px)",
                    stagger: {
                        amount: 1,
                    },
                }, "<"
            ).to({}, { duration: 0.1 }
            ).to('.competitionstuff',
                {
                    scale: 4,
                    autoAlpha: 0,
                    duration: 1,
                },
            ).to({}, {duration: 0.2})

    }, [])

    return (
        <div className="absolute h-screen w-screen flex items-end justify-between flex-col competitionstuff top-0 left-0 p-4 md:p-8">
            <h1 id='competitions-title' className="font-hexaframe text-4xl md:text-8xl w-full text-white">Competitions</h1>
            <p id='competitions-desc' className="font-stack-sans-text text-xl md:text-2xl w-full md:w-1/2 text-white">
                Dive into a thrilling lineup of competitions designed to challenge your technical expertise, creativity, and problem-solving skills.<br /><br /> With fast-paced rounds and real-world inspired tasks, these events push participants to think boldly, build smartly, and perform under pressure.
            </p>
        </div>
    )
}

