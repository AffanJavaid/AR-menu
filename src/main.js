import { initScene } from "../three/scene.js";
import { startAR } from "../xr/webxr.js";

document.getElementById("enter-ar").addEventListener("click", async () => {
  const app = initScene();
  await startAR(app);
});
