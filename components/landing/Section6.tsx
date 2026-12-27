import { useActiveSection } from "@/contexts/ActiveSectionContext";
import { AccumulativeShadows, OrbitControls, PerspectiveCamera, Plane, Sky, SpotLight, Text, useFBO, useTexture } from "@react-three/drei";
import { ComponentPropsWithoutRef, useEffect, useRef } from "react";
import { degToRad } from "three/src/math/MathUtils.js";
import { VR } from "../models/VR2";
import { useThree } from "@react-three/fiber";
import * as THREE from 'three'
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/all";
import { LensDistortion } from "@/postprocessing/LensDistortion";

gsap.registerPlugin(useGSAP, ScrollTrigger)

export default function Section6(props: ComponentPropsWithoutRef<'scene'>) {
    const { activeSection } = useActiveSection();
    const { size } = useThree();
    const cameraRef = useRef<THREE.PerspectiveCamera>(null);

    useGSAP(() => {
        if (!cameraRef.current) return;
        const scrollTimeline = gsap.timeline({
            paused: true,
            scrollTrigger: {
                trigger: "#hackathon-section",
                start: "top bottom",
                end: "bottom top",
                scrub: true,
                markers: false,
                id: "hackathon-id",
            }
        })

        scrollTimeline.fromTo(cameraRef.current,
            {
                fov: 2,
            },
            {
                fov: 50,
                duration: 1,
                onUpdate: () => cameraRef.current?.updateProjectionMatrix(),  // Essential for FOV updates
            }, "sync1"
        ).fromTo(cameraRef.current.position,
            {
                x: 0.05,
                y: -0.03,
                z: -0.5
            },
            {
                x: 0,
                y: 0,
                z: -0.5,
                duration: 1,
            }, "sync1"
        ).to(cameraRef.current.position,
            {
                y: 0.1,
            }, "sync2"
        ).to(cameraRef.current,
            {
                fov: 55,
                onUpdate: () => cameraRef.current?.updateProjectionMatrix(),  // Essential for FOV updates
            }, "sync2"
        ).to(cameraRef.current,
            {
                fov: 1,
                onUpdate: () => cameraRef.current?.updateProjectionMatrix(),  // Essential for FOV updates
            }, "sync3"
        ).to(cameraRef.current.position,
            {
                y:0.105,
                z:1.2,
            }, "sync3"
        )
    }, [])

    return (
        <scene {...props}>
            <directionalLight position={[4, 0, -4]} />
            <mesh receiveShadow>
                <boxGeometry args={[20, 20, 20]} />
                <meshPhysicalMaterial
                    color="#FFFFF0"
                    side={THREE.BackSide}
                />
            </mesh>
            {/* <OrbitControls makeDefault /> */}
            <PerspectiveCamera
                ref={cameraRef}
                makeDefault={activeSection === 6 || activeSection === 7 || activeSection === 8}
                rotation={[degToRad(0), degToRad(180), 0]}
                position={[0.05, -0.02, -0.5]}
            />
            <mesh
                visible={false}
                position={[0.05, -0.03, 0]}
            >
                <boxGeometry args={[0.1, 0.1, 0.1]} />
                <meshBasicMaterial color="orange" />
            </mesh>
            <VR />
            <Text
                font="/fonts/HexaframeCF-Bold.ttf"
                position={[0, 0.1, 2]}
                rotation={[0, degToRad(180), 0]}
                scale={1}
                fontSize={0.1}
            >
                Hackathon
                <meshBasicMaterial 
                    color="#F5F0EE"
                />
            </Text>
        </scene>
    )
}
