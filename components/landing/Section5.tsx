import { ComponentPropsWithoutRef, useRef } from "react";
import { SosDevice } from "../models/SosDevice";
import { Float, PerspectiveCamera, Stars, Text, } from "@react-three/drei";
import { useActiveSection } from "@/contexts/ActiveSectionContext";
import { degToRad } from "three/src/math/MathUtils.js";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/all";
import * as THREE from 'three';
import gsap from "gsap";
import { Debris2 } from "../models/Debris2";

gsap.registerPlugin(useGSAP, ScrollTrigger)

export default function Section5(props: ComponentPropsWithoutRef<'scene'>) {
    const { activeSection } = useActiveSection();
    const cameraRef = useRef<THREE.PerspectiveCamera>(null);
    const cameraGroupRef = useRef<THREE.Group>(null);
    const lookVec = new THREE.Vector3(0, 0, -4);

    useGSAP(() => {
        if (!cameraRef.current) return;
        if (!cameraGroupRef.current) return;

        const scrollTimeline = gsap.timeline({
            paused: true,
            scrollTrigger: {
                trigger: "#techtalks-section",
                start: "top bottom",
                end: "bottom top",
                scrub: true,
                markers: false,
                id: "techtalks-id",
            }
        })

        scrollTimeline
            .fromTo(cameraRef.current.position,
                {
                    x: -40,
                    y: 0,
                    z: 40,
                },
                {
                    x: 4,
                    y: 2,
                    z: -4,
                    onUpdate: () => {
                        if (!cameraRef.current) return;
                        cameraRef.current.lookAt(lookVec);
                    },
                    duration: 1,
                },
            ).to(cameraRef.current.position,
                {
                    x: 8,
                    y: 2,
                    z: -4,
                    duration: 1,
                    onUpdate: () => {
                        if (!cameraRef.current) return;
                        cameraRef.current.lookAt(lookVec);
                    },
                }
            )

        // scrollTimeline.scrollTrigger?.disable();
    }, [])

    return (
        <scene {...props} >
            <group ref={cameraGroupRef}>
                <PerspectiveCamera
                    ref={cameraRef}
                    fov={45}
                    makeDefault={activeSection === 5}
                />
            </group>
            {/* <OrbitControls makeDefault /> */}
            <group>
                <mesh
                    position={[8, 2, -4]}
                    visible={false}
                >
                    <boxGeometry args={[0.1, 0.1, 0.1]} />
                    <meshBasicMaterial color="orange" />
                </mesh>
                <directionalLight
                    position={[4.104, 0.957, -2.94]}
                    color={"#DAE9F7"}
                    intensity={5}
                />
                <directionalLight
                    position={[-4.104, 0.957, -2.94]}
                    color={"#3A3143"}
                    intensity={5}
                />
                <hemisphereLight
                    position={[0, 0, 0]}
                    color={"#3A3143"}
                    intensity={20}
                    groundColor={"#202A3F"}
                />
                <Stars
                    fade
                    speed={0.6}
                    radius={200}
                    depth={5}
                />
                <Float
                speed={8}
                rotationIntensity={0}
                floatingRange={[-0.05, 0.05]}
                >
                    <group
                        rotation={[degToRad(-21.00), degToRad(137.84), degToRad(63.67)]}
                        position={[0, 0, -4]}
                    >
                        <Text
                            font="/fonts/HexaframeCF-Bold.ttf"
                            position={[0.8, 0, 0]}
                            fontSize={0.2}
                            rotation={[degToRad(-90), degToRad(0), degToRad(-90)]}
                        >
                            Tech Talks
                            <meshPhysicalMaterial
                                side={THREE.FrontSide}
                                emissive={"#FFFFFF"}
                            />
                        </Text>
                    </group>
                    <SosDevice position={[0, 0, -4]} rotation={[degToRad(-21.00), degToRad(137.84), degToRad(63.67)]} />
                </Float>
                <Debris2
                    position={[8.104, -1.4, -8.14]}
                />
            </group>
        </scene >
    )
}
