import { LensDistortionEffect } from 'postprocessing'; // Core effect class
import * as THREE from 'three';
import React, { forwardRef, useMemo } from 'react';

export const LensDistortion = forwardRef(({
    distortion = new THREE.Vector2(0.5, 0.5),
    principalPoint = new THREE.Vector2(0, 0),
    focalLength = new THREE.Vector2(1, 1),
    skew = 0
}: { distortion: THREE.Vector2, principalPoint: THREE.Vector2, focalLength: THREE.Vector2, skew: number }, ref) => {
    const effect = useMemo(
        () => new LensDistortionEffect({
            distortion,
            principalPoint,
            focalLength,
            skew
        }),
        [distortion, principalPoint, focalLength, skew]
    );

    return <primitive ref={ref} object={effect} dispose={null} />;
});

LensDistortion.displayName = 'LensDistortion';
