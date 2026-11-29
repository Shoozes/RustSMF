import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import * as THREE from 'three';
import { writeVertexSkinWeights, getSkinAttributes } from './skinWeights';
import { createWeightPreview } from './weightPreview';

function makeFixture(withColor: boolean, vertexColors: boolean) {
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute([
    0, 0, 0,
    1, 0, 0,
    2, 0, 0,
  ], 3));
  geometry.setAttribute('skinIndex', new THREE.Uint16BufferAttribute([
    0, 1, 2, 3,
    0, 1, 2, 3,
    0, 1, 2, 3,
  ], 4));
  geometry.setAttribute('skinWeight', new THREE.Float32BufferAttribute([
    1, 0, 0, 0,
    0.25, 0.75, 0, 0,
    0, 1, 0, 0,
  ], 4));

  const originalColor = withColor
    ? new THREE.Float32BufferAttribute([
      0.1, 0.2, 0.3,
      0.4, 0.5, 0.6,
      0.7, 0.8, 0.9,
    ], 3)
    : undefined;
  if (originalColor) {
    geometry.setAttribute('color', originalColor);
  }

  const material = new THREE.MeshBasicMaterial({ vertexColors });
  const mesh: THREE.SkinnedMesh = new THREE.SkinnedMesh(geometry, material);
  const rootBone = new THREE.Bone();
  rootBone.name = 'Root';
  const armBone = new THREE.Bone();
  armBone.name = 'Arm';
  const skeleton = new THREE.Skeleton([rootBone, armBone]);
  mesh.bind(skeleton);

  const root = new THREE.Group();
  root.add(mesh);
  return { root, mesh, material, skeleton, originalColor };
}

describe('weight preview', () => {
  it('reads the live skin attributes in the shader without overwriting source colors or materials', () => {
    const fixture = makeFixture(true, true);
    const preview = createWeightPreview(fixture.root, 'Arm');
    const skin = getSkinAttributes(fixture.mesh.geometry)!;
    let renderedMaterial: THREE.Material | undefined;
    preview.render(() => {
      renderedMaterial = fixture.mesh.material as THREE.Material;
      assert.notEqual(renderedMaterial, fixture.material);
      const shader = {
        ...THREE.ShaderLib.basic,
        uniforms: {},
      } as Parameters<THREE.Material['onBeforeCompile']>[0];
      renderedMaterial.onBeforeCompile(shader, {} as THREE.WebGLRenderer);
      assert.equal(shader.uniforms.previewBoneIndex.value, 1);
      assert.match(shader.vertexShader, /equal\(skinIndex, vec4\(previewBoneIndex\)\)/);
      assert.match(shader.vertexShader, /dot\(selected, skinWeight\)/);
    });
    writeVertexSkinWeights(skin, 0, { indices: [0, 1, 0, 0], weights: [0, 1, 0, 0] });
    preview.render(() => {
      assert.equal(fixture.mesh.material, renderedMaterial);
      assert.equal(fixture.mesh.geometry.getAttribute('skinWeight'), skin.skinWeight);
      assert.equal(skin.skinWeight.getY(0), 1);
    });
    preview.dispose();

    assert.equal(fixture.mesh.geometry.getAttribute('color'), fixture.originalColor);
    assert.equal(fixture.mesh.material, fixture.material);
    assert.equal(fixture.material.vertexColors, true);
  });

  it('restores the current source assignments after a failed draw and releases preview materials', () => {
    const fixture = makeFixture(false, false);
    const sources = [fixture.material, new THREE.MeshBasicMaterial({ side: THREE.DoubleSide, opacity: 0.4 })];
    fixture.mesh.material = sources;
    const preview = createWeightPreview(fixture.root, 'Root');
    let disposed = 0;
    assert.throws(() => preview.render(() => {
      const materials = fixture.mesh.material as THREE.Material[];
      assert.equal(materials[1].side, THREE.DoubleSide);
      assert.equal(materials[1].opacity, 0.4);
      for (const material of materials) material.addEventListener('dispose', () => { disposed++; });
      throw new Error('draw failed');
    }), /draw failed/);
    assert.equal(fixture.mesh.material, sources);
    assert.equal(fixture.mesh.geometry.getAttribute('color'), undefined);
    assert.equal(fixture.material.vertexColors, false);
    preview.dispose();
    assert.equal(disposed, 2);
  });
});
