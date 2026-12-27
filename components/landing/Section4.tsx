import { Cloud, Clouds, Environment, OrbitControls, PerspectiveCamera, Sparkles, Stars, Text } from "@react-three/drei";
import { ComponentPropsWithoutRef, useRef, useState } from "react";
import { HubbleAnim } from "../models/Hubble";
import { useActiveSection } from "@/contexts/ActiveSectionContext";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/all";
import { useGSAP } from "@gsap/react";
import { Vector3 } from "three";
import * as THREE from 'three';
import { degToRad } from "three/src/math/MathUtils.js";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export default function Section4(props: ComponentPropsWithoutRef<'scene'>) {
    const { activeSection } = useActiveSection();
    const [animScrollProgress, setAnimScrollProgress] = useState(0);

    const cameraRef = useRef<THREE.PerspectiveCamera>(null);
    const cameraGroupRef = useRef<THREE.Group>(null);
    const cameraLookVec = new Vector3(0, 0, 0);

    useGSAP(() => {

        const scrollTimeline = gsap.timeline({
            paused: true,
            scrollTrigger: {
                trigger: "#workshop-section",
                start: "top bottom",
                end: "bottom top",
                scrub: true,
                markers: false,
                id: "workshop-id",
                onUpdate: (self) => {
                    setAnimScrollProgress(gsap.utils.mapRange(0, 0.5, 0, 1, self.progress));
                }
            }
        })

        if (!cameraRef.current) return;
        if (!cameraGroupRef.current) return;
        scrollTimeline.fromTo(cameraRef.current.position,
            {
                x: 0,
                y: 0,
                z: 256,
            },
            {
                x: -32,
                y: -4,
                z: 0,
                duration: 0.5,
                onUpdate: () => {
                    if (!cameraRef.current) return;
                    cameraRef.current.lookAt(cameraLookVec);
                }
            },
        ).to(cameraGroupRef.current.rotation,
            {
                z: degToRad(270),
                ease: "circ.inOut",
                duration: 0.5,
            }
        ).to(cameraRef.current.position,
            {
                x: 0,
                y: -2.3,
                z: 32,
                duration: 0.5,
                onUpdate: () => {
                    if (!cameraRef.current) return;
                    cameraRef.current.lookAt(cameraLookVec);
                }

            }
        ).to(cameraRef.current.position,
            {
                x: 0.0,
                y: -2.3,
                z: -64,
                duration: 0.5,

            }, "sync1"
        ).to(cameraGroupRef.current.rotation,
            {
                z: degToRad(0),
                duration: 0.5,
            }, "sync1"
        )

    }, [])

    return (
        <scene {...props}>
            <group
                ref={cameraGroupRef}
            >
                <PerspectiveCamera
                    ref={cameraRef}
                    makeDefault={activeSection === 4}
                    fov={50}
                    position={[8, 0, 32]}
                />
            </group>
            {/* <OrbitControls makeDefault /> */}
            <Stars
                fade
                speed={0.2}
                radius={200}
                depth={5}
            />
            <Text
                font="/fonts/HexaframeCF-Bold.ttf"
                position={[0.8, 0, 0]}
                fontSize={2}
                rotation={[degToRad(-90), degToRad(0), degToRad(-90)]}
            >
                Workshops
                <meshPhysicalMaterial
                    side={THREE.FrontSide}
                    emissive={"#FFFFFF"}
                />
            </Text>
            <HubbleAnim
                visible={true}
                rotation={[0, degToRad(180), 0]}
                scrollProgress={animScrollProgress}
            />
            <hemisphereLight
                position={[0, 0, 0]}
                color={"#049EF4"}
                intensity={2}
                groundColor={"#000000"}
            />
            <directionalLight
                position={[32, 30, 13]}
                intensity={11}
            />
            <mesh
                position={[32, 30, 13]}
                visible={false}
            >
                <boxGeometry args={[0.1, 0.1, 0.1]} />
                <meshBasicMaterial color="orange" />
            </mesh>
        </scene>
    )
}
