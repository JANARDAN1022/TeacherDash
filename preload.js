// Preload file - keep minimal and avoid exposing Node in renderer
const { contextBridge } = require("electron");

contextBridge.exposeInMainWorld("electron", {
  // no-op placeholder for secure APIs if needed later
});
