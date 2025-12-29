import * as THREE from "three";

export function addLights(scene) {
  scene.add(new THREE.HemisphereLight(0xffffff, 0xbbbbff, 1));

  const dirLight = new THREE.DirectionalLight(0xffffff, 1);
  dirLight.position.set(1, 2, 1);
  scene.add(dirLight);
}
