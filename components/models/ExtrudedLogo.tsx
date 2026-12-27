import { useGLTF } from "@react-three/drei"
import { ComponentPropsWithoutRef } from "react";

export default function ExtrudedLogo(props:ComponentPropsWithoutRef<'group'>) {

    const {nodes} = useGLTF('/models/yantra_logo.glb')
    const Logo = nodes.Logo;

    return (
        <group {...props}>
            <mesh {...Logo}>
                <meshStandardMaterial 
                    color={"#FFFFFF"}
                    emissive={"#FAFAFA"}
                    emissiveIntensity={1}
                />
            </mesh>
        </group>
    )
}

