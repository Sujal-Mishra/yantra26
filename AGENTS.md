# Build commands
npm run dev          # Start dev server
npm run build        # Production build
npm run lint         # Run ESLint

# Code style
- "use client" directive for all client components
- 4-space indentation, double quotes, trailing commas
- TypeScript strict mode enabled
- Use @/ alias for imports (configured in tsconfig)
- forwardRef components: add displayName
- 3D props: use ComponentPropsWithoutRef<'group'> or similar
- Guard ref access: if (ref.current) { ... }
- PascalCase components, camelCase variables
- Three.js patterns: use @react-three/fiber + @react-three/drei
- Custom shaders in shaders/ directory (.frag, .vert, .glsl extensions)
- GLTF models in public/models/ directory
