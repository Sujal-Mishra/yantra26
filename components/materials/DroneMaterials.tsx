import * as THREE from 'three';

export function Drone1Mat() {
    return (
        <meshPhysicalMaterial
            color={"#F68983"}
            metalness={0.95}
            roughness={0.1}
            reflectivity={1}
            side={THREE.DoubleSide}
        />
    )
}

export function Drone2Mat() {
    return (
        <meshPhysicalMaterial
            color={"#A1BCFF"}
            metalness={0.95}
            roughness={0.1}
            reflectivity={1}
            side={THREE.DoubleSide}
        />
    )
}
