import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader";

export async function loadModel(url) {
  const loader = new GLTFLoader();

  return new Promise((resolve, reject) => {
    loader.load(
      url,
      (gltf) => {
        const model = gltf.scene;
        model.scale.setScalar(0.5); // adjust per dish
        resolve(model);
      },
      undefined,
      reject
    );
  });
}
