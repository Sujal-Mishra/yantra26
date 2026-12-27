import { Billboard, OrbitControls, PerspectiveCamera, Sky, Text } from "@react-three/drei";
import { ComponentPropsWithoutRef, useEffect, useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import * as THREE from "three"
import gsap from "gsap";
import { ScrollTrigger } from "gsap/all";
import { TVSceneFinal } from "../models/TV";
import { useActiveSection } from "@/contexts/ActiveSectionContext";
import { DroneAnim } from "../models/DroneAnim";
import { useThree } from "@react-three/fiber";

gsap.registerPlugin(useGSAP, ScrollTrigger)

export default function Section3(props: ComponentPropsWithoutRef<'group'>) {
    const pi = Math.PI;
    const { size, viewport } = useThree();

    const { activeSection } = useActiveSection();

    const cameraRef = useRef<THREE.PerspectiveCamera>(null);
    const titleRef = useRef<THREE.Mesh>(null);
    const titleLookDir = new THREE.Vector3(-2, 0.4, 5.4);
    const isDronesVisibleRef = useRef(false);
    const [isDronesVisible, setIsDronesVisible] = useState(false);
    const [droneAnimScrollProgress, setDroneAnimScrollProgress] = useState(0);
    const captureScrollProgressRef1 = useRef({ value: 0.8 });
    const captureScrollProgressRef2 = useRef({ value: 0 });
    const shaderMaterialRef = useRef<THREE.MeshPhysicalMaterial>(null);
    const transitionPlaneMaterialRef = useRef<THREE.MeshBasicMaterial>(null);

    const droneVisibilityPoint = 0.6028199090909091;

    const cameraLocalRotation = {
        rotationX: 0,
        rotationY: 0,
        rotationZ: 0
    };

    const cameraLocalRotationOldValues = {
        rotationX: 0,
        rotationY: 0,
        rotationZ: 0
    };

    useGSAP(() => {
        const ctx = gsap.context(() => {
            if (!cameraRef.current) return;
            if (!titleRef.current) return;
            if (!shaderMaterialRef.current) return;

            const scrollTimeline = gsap.timeline({
                paused: true,
                scrollTrigger: {
                    trigger: "#events-section",
                    start: "top bottom",
                    end: "bottom top",
                    scrub: true,
                    markers: false,
                    id: "events-id",
                    onUpdate: (self) => {
                        const visible = self.progress > droneVisibilityPoint;

                        if (visible !== isDronesVisibleRef.current) {
                            isDronesVisibleRef.current = visible;
                            setIsDronesVisible(visible)
                        }
                    }
                }
            })

            const cameraLookDir = new THREE.Vector3(0, 1.0651, 0.00);
            scrollTimeline
                .fromTo(cameraRef.current?.position,
                    {
                        x: 0.04,
                        y: 1.0651,
                        z: 0.60,
                    },
                    {
                        x: 0,
                        y: 1,
                        z: 5,
                        onUpdate: () => {
                            if (!cameraRef.current) return;
                            cameraRef.current.lookAt(cameraLookDir);
                        },
                        duration: 0.2,
                    },
                    1
                )
                .to(cameraRef.current.position,
                    {
                        x: -2,
                        y: 0.4,
                        z: 5.4,
                        onUpdate: () => {
                            if (!cameraRef.current) return;
                            cameraRef.current.lookAt(cameraLookDir)
                        },
                        duration: 1
                    },
                    1.2
                ).to(cameraLocalRotation,
                    {
                        rotationX: 3,
                        duration: 0.5,
                        ease: "circ.inOut",
                        onUpdate: () => {
                            if (cameraRef.current) {
                                cameraRef.current.rotateX(THREE.MathUtils.degToRad(cameraLocalRotation.rotationX - cameraLocalRotationOldValues.rotationX));
                                cameraLocalRotationOldValues.rotationX = cameraLocalRotation.rotationX;
                            }

                        },
                    },
                    2.5
                )
                // .to(cameraRef.current.rotation,
                //     {
                //         x: pi * 0.05,
                //         y: -pi * 0.12,
                //         z: pi * 0.02,
                //         duration: 1,
                //     },
                //     0.2
                // )
                .fromTo(titleRef.current?.position,
                    {
                        x: 0,
                        y: -2,
                        z: -5,
                    },
                    {
                        x: 0,
                        y: 2,
                        z: -5,
                        duration: 1
                    },
                    2.5
                )
                .to(titleRef.current?.position,
                    {
                        x: 0,
                        y: -2,
                        z: -5,
                        duration: 1,
                    },
                    4
                ).to(cameraRef.current.position,
                    {
                        y: 1,
                        duration: 1,
                    },
                    4
                ).to(cameraLocalRotation,
                    {
                        rotationX: 31,
                        duration: 1,
                        ease: "circ.inOut",
                        onUpdate: () => {
                            if (cameraRef.current) {
                                cameraRef.current.rotateX(THREE.MathUtils.degToRad(cameraLocalRotation.rotationX - cameraLocalRotationOldValues.rotationX));
                                cameraLocalRotationOldValues.rotationX = cameraLocalRotation.rotationX;
                            }

                        },
                    },
                    4.5
                ).to(cameraRef.current.position,
                    {
                        x: 0,
                        y: 15,
                        z: 0,
                        duration: 1,
                        ease: "circ.inOut",
                    }
                ).to(cameraRef.current,
                    {
                        fov: size.width < 724 ? 100 : 50,
                        duration: 0.2,
                        onUpdate: () => cameraRef.current?.updateProjectionMatrix(),  // Essential for FOV updates
                    }
                )
                .to({},
                    {
                        duration: 3,
                        ease: "circ.inOut",
                        onUpdate: () => {
                            const value = gsap.utils.mapRange(droneVisibilityPoint, 1, 0, 1, scrollTimeline.progress());
                            setDroneAnimScrollProgress(value);
                            if (shaderMaterialRef.current) {
                                const opacity = gsap.utils.clamp(0, 1, gsap.utils.mapRange(0.2, 1, 0, 1, value));
                                shaderMaterialRef.current.opacity = opacity;
                            }
                        },
                    }
                )
                .to(cameraRef.current.position,
                    {
                        x: 5.2,
                        y: 26,
                        z: -12.4,
                        ease: "power2.in",
                        duration: 0.5,
                        onComplete: () => {
                            captureScrollProgressRef2.current.value = scrollTimeline.progress();
                        }
                    }
                ).to(transitionPlaneMaterialRef.current, {
                    opacity: 1,
                    duration: 1,
                })
        })

        return () => ctx.revert();

    }, [])


    return (
        <group {...props} dispose={null}>
            <PerspectiveCamera
                ref={cameraRef}
                makeDefault={activeSection === 3}
                fov={50}
            />
            {/* <OrbitControls makeDefault /> */}
            <Sky
                distance={1003000}
                rayleigh={1.5}
                turbidity={8}
                azimuth={0.0}
                inclination={0.53}
                mieCoefficient={0.000}
                mieDirectionalG={0.8}
            />
            <directionalLight
                color={"#fff3d6"}
                castShadow={true}
                position={[12, 1, 12]}
                visible={!isDronesVisible}
                intensity={2}
            />
            <directionalLight
                color={"#A5C6DF"}
                position={[-20, 1, 4]}
                visible={!isDronesVisible}
                intensity={1.5}
            />
            <hemisphereLight visible={!isDronesVisible} groundColor={"#FFEB6C"} color={"#59737D"} intensity={8.0} />

            <hemisphereLight visible={isDronesVisible} groundColor={"#FFFFFF"} color={"#8DADCD"} intensity={1.0} />
            <directionalLight
                position={[10, 15, 10]} // high & angled like the sun
                color={"#fff3d6"}
                visible={isDronesVisible}
                intensity={3}
                castShadow
            />
            <pointLight
                position={[0.4, 16, -0.8]}
                castShadow
                intensity={5}
            />
            <mesh
                position={[5.6, 26.8, -13.4]}
                visible={false}
            >
                <boxGeometry args={[.1, .1, .1]} />
                <meshStandardMaterial color="orange" />
            </mesh>
            <directionalLight
                position={[-10, 20, 10]} // high & angled like the sun
                color={"#fff3d6"}
                visible={isDronesVisible}
                intensity={1}
                castShadow
            />
            <Billboard
                follow={true}
            >
                <Text
                    font="/fonts/HexaframeCF-Bold.ttf"
                    ref={titleRef}
                    fontSize={size.width / 640 * 0.8}
                    anchorX="center"
                    anchorY="middle"
                >
                    EVENTS
                    <meshStandardMaterial emissive={"#FFFFFF"} />
                </Text>
            </Billboard>
            <Billboard
                follow={true}
                lockX={false}
                lockY={false}
                lockZ={false}
                position={[5.0, 26, -12.4]}
                visible={isDronesVisible}
            >
                <Text
                    font="/fonts/HexaframeCF-Bold.ttf"
                    fontSize={2}
                    visible={false}
                >
                    Competitions
                    <meshStandardMaterial
                        ref={shaderMaterialRef}
                        emissive={"#FFFFFF"}
                        opacity={0}
                        transparent
                    />
                </Text>
            </Billboard>
            <TVSceneFinal rotation={[0, -pi / 3, 0]} receiveShadow />
            <DroneAnim scrollProgress={droneAnimScrollProgress} position={[-0.5, 14.5, 1]} rotation={[0.6807, -0.377, 0.0628]} />
            <Billboard
                position={[5.6, 26.8, -13.4]}
                follow={true}
                lockX={false}
                lockY={false}
                lockZ={false}
            >
                <mesh
                    visible={true}
                >
                    <planeGeometry
                        args={[viewport.width * 20, viewport.height * 20]}
                    >
                    </planeGeometry>
                    <meshBasicMaterial
                        ref={transitionPlaneMaterialRef}
                        color={"black"}
                        opacity={0.0}
                        transparent
                    />
                </mesh>
            </Billboard>
        </group>
    )
}
