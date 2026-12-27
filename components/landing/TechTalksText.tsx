import { useGSAP } from "@gsap/react"
import gsap from "gsap"
import { SplitText } from "gsap/all";

gsap.registerPlugin(useGSAP, SplitText);
export default function TechtalksText() {
    useGSAP(() => {

        const compTitle = SplitText.create('#techtalks-title', { type: "chars", })
        const compDesc = SplitText.create('#techtalks-desc', { type: "words", })
        const timeline1 = gsap.timeline({
            paused: true,
            scrollTrigger: {
                markers: false,
                scrub: true,
                trigger: "#techtalks-section",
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
            ).to('#techtalksstuff', {
                scale: 0.5,
                autoAlpha:0,
                duration: 0.5,
            })

    }, [])

    return (
        <div id='techtalksstuff' className="absolute h-screen w-screen flex items-start justify-between flex-col techtalksstuff top-0 left-0 p-4 md:p-8">
            <div />
            <p id='techtalks-desc' className="font-stack-sans-text text-xl md:text-2xl w-full md:w-1/2 text-white">
                Discover new perspectives through expert-led sessions that dive into technology, innovation, and the journeys behind successful ideas.<br /> Tech talks are where learning meets inspiration.
            </p>
        </div>
    )
}

