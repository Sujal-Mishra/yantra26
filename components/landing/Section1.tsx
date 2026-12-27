import { useVideoTexture, PerspectiveCamera, OrbitControls, Float } from "@react-three/drei";
import { useThree } from "@react-three/fiber";
import { ComponentPropsWithoutRef, useActionState, useEffect, useRef, useState } from "react";
import ExtrudedLogo from "../models/ExtrudedLogo";
import Y from "../models/Y";
import * as THREE from "three"
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/all";
import { degToRad } from "three/src/math/MathUtils.js";
import { useActiveSection } from "@/contexts/ActiveSectionContext";

gsap.registerPlugin(useGSAP, ScrollTrigger)

export default function Section1(props: ComponentPropsWithoutRef<'group'>) {
    const videoTexture = useVideoTexture("/backgrounds/hero_section.mkv")
    const { viewport } = useThree();
    const pi = Math.PI;
    const { activeSection } = useActiveSection();

    const meshRef = useRef<THREE.Mesh>(null);
    const meshGroupRef = useRef<THREE.Group>(null);
    const backgroundElementsGroupRef = useRef<THREE.Group>(null);
    const [isYPlaneVisible, setIsYPlaneVisible] = useState(false);
    const scrollTriggerRef = useRef<ScrollTrigger>(null);

    useGSAP(() => {
        if (!meshRef.current) return;
        if (!meshGroupRef.current) return;
        if (!backgroundElementsGroupRef.current) return;

        const scrollTimeline = gsap.timeline({
            paused: true,
            scrollTrigger: {
                trigger: "#hero-about-transition-section",
                start: "top bottom",
                end: "top top",
                scrub: true,
                markers: false,
                id: "section1"
            }
        });

        scrollTimeline
            .fromTo(
                meshGroupRef.current.rotation,
                {
                    x: pi / 2 - 0.4,
                    y: -0.1,
                    z: pi / 8,
                },
                {
                    x: pi / 2,
                    y: 0,
                    z: 0,
                    duration: .1,
                    ease: "power1.out",
                },
                0
            ).to(
                meshRef.current.rotation,
                {
                    x: 0,
                    y: 0,
                    z: degToRad(270),
                    duration: 1,
                    onUpdate: () => {
                        if (meshRef.current)
                            setIsYPlaneVisible(meshRef.current.rotation.z >= Math.PI / 2)
                    },
                    ease: "power1.out",
                },
                0
            ).to(
                meshGroupRef.current.position,
                {
                    z: 88,
                    y: -10,
                    duration: 1,
                    ease: "power1.out",
                },
                0.5
            ).to(backgroundElementsGroupRef.current.position,
                {
                    z: -20,
                    duration: 1,
                    ease: "power1.out"
                },
                0.0
            );

        scrollTriggerRef.current = scrollTimeline.scrollTrigger ?? null;

    }, [])

    const bgPlaneScale = 20;

    return (
        <group {...props}>
            <PerspectiveCamera makeDefault={activeSection === 1} position={[0, 0, 110]} fov={60} />
            {/* <OrbitControls makeDefault/> */}
            <group
                ref={backgroundElementsGroupRef}
            >
                <mesh position={[0, 0, 0]} visible={true}>
                    <planeGeometry args={[viewport.width + (bgPlaneScale * 16 / 9), viewport.height + bgPlaneScale]} />
                    <meshBasicMaterial map={videoTexture} toneMapped={false} />
                </mesh>
                {/* <OrbitControls makeDefault /> */}
                <ExtrudedLogo position={[0, 0, 3]} rotation={[pi / 2, 0, 0]} scale={gsap.utils.clamp(11, 35, viewport.width / 5)} />
            </group>
            <directionalLight intensity={20} position={[25, -45, 0]} />
            <directionalLight intensity={20} position={[-25, -45, 0]} />
            <Float
                speed={8}
                rotationIntensity={0}
                floatingRange={[-1, 1]}
            >
                <group
                    ref={meshGroupRef}
                    position={[0, 0, 25]}
                    scale={gsap.utils.mapRange(45, 250, 15, 30, viewport.width)}
                    rotation={[pi / 2 - 0.4, -0.1, pi / 8]}
                >
                    <Y ref={meshRef} isVisible={isYPlaneVisible} />
                </group>
            </Float>
        </group>
    );

}
