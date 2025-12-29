import * as THREE from "three";
import { loadModel } from "../three/loader";

export async function startAR(app) {
  const { scene, camera, renderer } = app;

  const session = await navigator.xr.requestSession("immersive-ar", {
    requiredFeatures: ["hit-test"]
  });

  renderer.xr.setSession(session);

  const referenceSpace = await session.requestReferenceSpace("local");
  const viewerSpace = await session.requestReferenceSpace("viewer");
  const hitTestSource = await session.requestHitTestSource({ space: viewerSpace });

  let modelPlaced = false;
  let model;

  session.addEventListener("select", async () => {
    if (!modelPlaced) {
      model = await loadModel("/models/burger.glb"); // TEMP static
      scene.add(model);
      modelPlaced = true;
    }
  });

  renderer.setAnimationLoop((time, frame) => {
    if (frame && !modelPlaced) {
      const hitTestResults = frame.getHitTestResults(hitTestSource);
      if (hitTestResults.length > 0) {
        const pose = hitTestResults[0].getPose(referenceSpace);
        if (pose) {
          // Optional reticle logic here
        }
      }
    }
    renderer.render(scene, camera);
  });
}
