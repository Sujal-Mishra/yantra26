import { forwardRef } from "react"
import { useGLTF, MeshTransmissionMaterial } from "@react-three/drei"
import * as THREE from "three"
import { GLTF } from 'three-stdlib'

type GLTFResult = GLTF & {
    nodes: {
        LetterY: THREE.Mesh
        Plane: THREE.Mesh
    }
}

type PlaneProps = {
    isVisible: boolean
}

const Y = forwardRef<THREE.Mesh, PlaneProps>((planeProps, ref) => {
    const { nodes } = useGLTF('/models/why.glb') as unknown as GLTFResult;
    const LetterY = nodes.LetterY
    const Plane = nodes.Plane

    return (
        <group ref={ref} dispose={null}>
            <mesh
                {...LetterY}
            >
                <mesh
                    geometry={Plane.geometry}
                    material={Plane.material}
                >
                    <meshStandardMaterial
                        color={"#FFFFFF"}
                        emissive={"#FFFFFF"}
                        emissiveIntensity={1}
                        transparent
                        opacity={planeProps.isVisible ? 1 : 0}
                    />
                </mesh>
                <MeshTransmissionMaterial
                    thickness={0.02}
                    transmissionSampler={true}
                    backside={false}
                    backsideThickness={0.01}
                    samples={4}
                    ior={1.5}
                    resolution={512}
                    backsideResolution={0}
                    roughness={0.0}
                    distortion={0.1}
                    distortionScale={0.1}
                    chromaticAberration={0.6}
                    attenuationColor={"#000000"}
                    transmission={1.0}
                    transparent
                />
            </mesh>
        </group>
    )
})
Y.displayName = "Y"
export default Y

