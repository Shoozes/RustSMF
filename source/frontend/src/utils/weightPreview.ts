import * as THREE from 'three';
import { getSkinAttributes } from './skinWeights';
import { isThreeSkinnedMesh } from './threeTypeGuards';

type PreviewMesh = {
  mesh: THREE.SkinnedMesh;
  boneIndex: number;
  materials: Map<THREE.Material, THREE.MeshBasicMaterial>;
};

function createPreviewMaterial(boneIndex: number): THREE.MeshBasicMaterial {
  const material = new THREE.MeshBasicMaterial({ toneMapped: false });
  material.onBeforeCompile = (shader) => {
    shader.uniforms.previewBoneIndex = { value: boneIndex };
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', `#include <common>
        uniform float previewBoneIndex;
        varying float vPreviewWeight;
      `)
      .replace('#include <begin_vertex>', `#include <begin_vertex>
        vec4 selected = vec4(equal(skinIndex, vec4(previewBoneIndex)));
        vPreviewWeight = clamp(dot(selected, skinWeight), 0.0, 1.0);
      `);
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', `#include <common>
        varying float vPreviewWeight;
      `)
      .replace('#include <color_fragment>', `#include <color_fragment>
        vec3 cold = vec3(0.02, 0.035, 0.07) + diffuseColor.rgb * 0.08;
        vec3 amber = vec3(1.0, 0.47, 0.024);
        vec3 hot = vec3(1.0, 0.018, 0.012);
        diffuseColor.rgb = vPreviewWeight < 0.5
          ? mix(cold, amber, 2.0 * vPreviewWeight)
          : mix(amber, hot, 2.0 * vPreviewWeight - 1.0);
      `);
  };
  return material;
}

function previewMaterialFor(entry: PreviewMesh, source: THREE.Material): THREE.MeshBasicMaterial {
  let material = entry.materials.get(source);
  if (!material) {
    material = createPreviewMaterial(entry.boneIndex);
    entry.materials.set(source, material);
  }
  const map = 'map' in source && source.map instanceof THREE.Texture ? source.map : null;
  const alphaMap = 'alphaMap' in source && source.alphaMap instanceof THREE.Texture ? source.alphaMap : null;
  if (material.map !== map || material.alphaMap !== alphaMap || material.side !== source.side) {
    material.map = map;
    material.alphaMap = alphaMap;
    material.side = source.side;
    material.needsUpdate = true;
  }
  material.alphaTest = source.alphaTest;
  material.opacity = source.opacity;
  material.transparent = source.transparent;
  material.depthTest = source.depthTest;
  material.depthWrite = source.depthWrite;
  material.visible = source.visible;
  return material;
}

export function createWeightPreview(root: THREE.Object3D, selectedBoneName: string) {
  const entries: PreviewMesh[] = [];
  root.traverse((object) => {
    if (!isThreeSkinnedMesh(object) || !object.skeleton || !getSkinAttributes(object.geometry)) return;
    const boneIndex = object.skeleton.bones.findIndex((bone) => bone.name === selectedBoneName);
    entries.push({ mesh: object, boneIndex, materials: new Map() });
  });

  return {
    render(renderScene: () => void): void {
      // Export and history see the source materials, including after a failed draw.
      const assignments = entries.map(({ mesh }) => mesh.material);
      try {
        entries.forEach((entry, index) => {
          const source = assignments[index];
          entry.mesh.material = Array.isArray(source)
            ? source.map((material) => previewMaterialFor(entry, material))
            : previewMaterialFor(entry, source);
        });
        renderScene();
      } finally {
        entries.forEach(({ mesh }, index) => { mesh.material = assignments[index]; });
      }
    },
    dispose(): void {
      for (const entry of entries) {
        entry.materials.forEach((material) => material.dispose());
        entry.materials.clear();
      }
    },
  };
}
