"use client";
import { Canvas, useThree } from "@react-three/fiber";
import { Bloom, ChromaticAberration, EffectComposer, LensFlare, N8AO } from "@react-three/postprocessing";
import { BlendFunction, KernelSize, Resolution } from 'postprocessing'
import { LensDistortion } from "@/postprocessing/LensDistortion";
import * as THREE from "three"
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import Section1 from "./Section1";
import { ScrollSmoother, ScrollTrigger } from "gsap/all";
import Section2 from "./Section2";
import { ActiveSectionContextProvider, useActiveSection } from "@/contexts/ActiveSectionContext";
import Section3 from "./Section3";
import { Suspense, useEffect, useState } from "react";
import { Bvh, Loader, PerformanceMonitor, useEnvironment } from "@react-three/drei";
import Section4 from "./Section4";
import Section5 from "./Section5";
import { Color } from "three";
import Section6 from "./Section6";
import TimelineSection from "./TimelineSection";
import AboutSection from "./AboutSection";
import CompetitionText from "./CompetitionText";
import WorkshopText from "./WorkshopText";
import TechtalksText from "./TechTalksText";
import HackathonsText from "./HackathonsText";
import AboutDSW from "./AboutDSW";

gsap.registerPlugin(useGSAP, ScrollSmoother, ScrollTrigger);

function Scene() {
    const { scene } = useThree();
    const { activeSection } = useActiveSection();
    const section5Env = useEnvironment({ files: "/hdris/neb.jpg" })
    const section4Env = useEnvironment({ files: "/hdris/above_earth_4k_compressed.jpg" })

    useEffect(() => {
        console.log(activeSection);

        if (activeSection === 5) {
            scene.background = section5Env;
            scene.environment = section5Env;
            scene.fog = null;
        } else if (activeSection === 6) {
            scene.fog = new THREE.FogExp2(0xffffff, .05);
        }
        else {
            scene.background = section4Env;
            scene.environment = section4Env;
            scene.fog = null;
        }

    }, [scene, activeSection, section4Env, section5Env])

    return (
        <>
            <ScrollableContent />

            <EffectComposer>
                {/* <N8AO  */}
                {/*     aoRadius={50} distanceFalloff={0.2} intensity={1} */}
                {/* /> */}
                <Bloom
                    intensity={0.1} // The bloom intensity.
                    kernelSize={KernelSize.MEDIUM} // blur kernel size
                    luminanceThreshold={0.9} // luminance threshold. Raise this value to mask out darker elements in the scene.
                    luminanceSmoothing={0.025} // smoothness of the luminance threshold. Range is [0, 1]
                    mipmapBlur={true} // Enables or disables mipmap blur.
                />
                {/* <LensFlare /> */}
                {/* <ChromaticAberration */}
                {/*     offset={[0.0005, 0.0005]} */}
                {/* /> */}
                <LensDistortion
                    distortion={new THREE.Vector2(0.05, 0.05)}
                    principalPoint={new THREE.Vector2(0.0, 0.0)}
                    focalLength={new THREE.Vector2(0.8, 0.8)}
                    skew={0.0}
                />
            </EffectComposer>
        </>
    )
}

function ScrollableContent() {
    const { activeSection, setActiveSection } = useActiveSection();
    useGSAP(() => {
        ScrollTrigger.create({
            trigger: "#hero-section",
            start: "top bottom",
            end: "bottom top",
            onEnter: () => setActiveSection(1),
            onEnterBack: () => setActiveSection(1),
        });

        ScrollTrigger.create({
            trigger: "#about-section",
            start: "top bottom",
            end: "bottom top",
            onEnter: () => setActiveSection(2),
            onEnterBack: () => setActiveSection(2),
        });

        ScrollTrigger.create({
            trigger: "#events-section",
            start: "top bottom",
            end: "bottom top",
            onEnter: () => setActiveSection(3),
            onEnterBack: () => setActiveSection(3),
        });

        ScrollTrigger.create({
            trigger: "#workshop-section",
            start: "top bottom",
            end: "bottom top",
            onEnter: () => setActiveSection(4),
            onEnterBack: () => setActiveSection(4),
        });

        ScrollTrigger.create({
            trigger: "#techtalks-section",
            start: "top bottom",
            end: "bottom top",
            onEnter: () => setActiveSection(5),
            onEnterBack: () => setActiveSection(5),
        });

        ScrollTrigger.create({
            trigger: "#hackathon-section",
            start: "top bottom",
            end: "bottom top",
            onEnter: () => setActiveSection(6),
            onEnterBack: () => setActiveSection(6),
            markers: false,
        });

        ScrollTrigger.create({
            trigger: "#aboutdsw-section",
            start: "top bottom",
            end: "bottom top",
            onEnter: () => setActiveSection(7),
            onEnterBack: () => setActiveSection(7),
            markers: false,
        });

        ScrollTrigger.create({
            trigger: "#timeline-section",
            start: "top bottom",
            end: "bottom top",
            onEnter: () => setActiveSection(8),
            onEnterBack: () => setActiveSection(8),
            markers: false,
        });
    }, [])
    return (
        <>
            <Section1 visible={activeSection === 1} />
            <Section2 visible={activeSection === 2} />
            <Section3 visible={activeSection === 3} />
            <Section4 visible={activeSection === 4} />
            <Section5 visible={activeSection === 5} />
            <Section6 visible={activeSection === 6 || activeSection === 7 || activeSection === 8} />
        </>
    );
}

export default function ThreeDeeStuff() {
    useGSAP(() => {
        ScrollSmoother.create({
            smooth: 2, // how long (in seconds) it takes to "catch up" to the native scroll position
            effects: true, // looks for data-speed and data-lag attributes on elements
            smoothTouch: 1 // much shorter smoothing time on touch devices (default is NO smoothing on touch devices)
        });
    }, [])


    const [dpr, setDpr] = useState(1);

    return (
        <>
            <ActiveSectionContextProvider>
                <div className="h-screen w-full fixed top-0 -z-10">
                    <Canvas
                        flat
                        shadows
                        dpr={dpr}
                    >
                        <Suspense fallback={null}>
                            <PerformanceMonitor onIncline={() => setDpr(1)} onDecline={() => setDpr(0.8)} />
                            <Scene />
                        </Suspense>
                    </Canvas>
                    <Loader />
                </div>
                <div id="smooth-content" className="pointer-events-none">
                    <section id="hero-section" className="h-screen"></section>
                    <section id="hero-about-transition-section" className="h-screen"></section>
                    <section id="about-section" className="h-[1vh]"></section>
                    <section id="about-events-transition-section" className="h-screen"></section>
                    <section id="events-section" className="h-[200vh] pointer-events-none"></section>
                    <section id="events-workshop-transition-section" className="h-screen"></section>
                    <section id="workshop-section" className="h-[80vh] pointer-events-none"></section>
                    <section id="workshop-techtalks-transition-section" className="h-screen"></section>
                    <section id="techtalks-section" className="h-[10vh] pointer-events-none"></section>
                    <section id="events-timeline-transition-section" className="h-screen"></section>
                    <section id="hackathon-section" className="h-[40vh] pointer-events-none"></section>
                    <section id="hackathon-timeline-transition-section" className="h-screen"></section>
                    <section id="aboutdsw-section" className="h-[10vh]"></section>
                    <section id="aboutdsw-timeline-transition-section" className="h-screen"></section>
                    <section id="timeline-section" className="h-[10vh]"></section>
                    <section id="timeline-gallery-transition-section" className="h-screen"></section>
                    {/* <section id="gallery-section" className="h-screen">Gallery</section> */}
                    {/* <section id="gallery-sponsors-transition-section" className="h-screen">Transition</section> */}
                    {/* <section id="sponsors-section" className="h-screen">Sponsors</section> */}
                </div>
                <NormalContent />
            </ActiveSectionContextProvider>
        </>
    )
}

function NormalContent() {
    const { activeSection } = useActiveSection();
    return (
        <>
            {activeSection === 2 && <AboutSection />}
            {activeSection === 3 && <CompetitionText />}
            {activeSection === 4 && <WorkshopText />}
            {activeSection === 5 && <TechtalksText />}
            {activeSection === 6 && <HackathonsText />}
            {activeSection === 7 && <AboutDSW />}
            {activeSection === 8 && <TimelineSection />}
        </>
    );
}
