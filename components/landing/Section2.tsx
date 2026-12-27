import { useActiveSection } from "@/contexts/ActiveSectionContext";
import { PerspectiveCamera } from "@react-three/drei";
import { useThree } from "@react-three/fiber";
import { ComponentPropsWithoutRef } from "react";

export default function Section2(props: ComponentPropsWithoutRef<'group'>) {
    const { viewport } = useThree();
    const { activeSection } = useActiveSection();
    return (
        <group {...props}>
            <PerspectiveCamera
                makeDefault={activeSection === 2}
                fov={50}
                position={[0,0,110]}
            />
            <mesh position={[0, 0, 0]} visible={true}>
                <planeGeometry args={[viewport.width, viewport.height]} />
                <meshStandardMaterial
                    color={"#FFFFFF"}
                    emissive={"#FFFFFF"}
                />
            </mesh>
        </group>
    )
}
