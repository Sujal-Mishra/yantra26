uniform sampler2D uSceneTexture;
uniform vec2 uResolution;
uniform float uIOR;              // Index of Refraction (e.g., 1.5 for glass)
uniform float uChromaticAberration; // Strength of RGB separation
uniform float uFresnelPower;      // Fresnel effect intensity
uniform float uRefractionStrength;

varying vec3 vNormal;
varying vec2 vUv;

void main(){
    vec3 normal = normalize(vNormal);
    if(!gl_FrontFacing) { 
        normal = -normal;
    }
    vec2 screenUV = gl_FragCoord.xy/uResolution;

    vec3 viewDirection = vec3(0.0, 0.0, 1.0);

    float fresnel = pow(1.0 - abs(dot(normal, viewDirection)), uFresnelPower);
    vec2 refractionOffset = normal.xy * uRefractionStrength;
    if(!gl_FrontFacing) { 
        normal = -normal;
    }

    vec2 refractR = screenUV + refractionOffset * (1.0 + uChromaticAberration);
    vec2 refractG = screenUV + refractionOffset;
    vec2 refractB = screenUV + refractionOffset * (1.0 - uChromaticAberration);

    float r = texture2D(uSceneTexture, refractR).r;
    float g = texture2D(uSceneTexture, refractG).g;
    float b = texture2D(uSceneTexture, refractB).b;

    gl_FragColor = vec4(r, g, b, 1.0);
}
