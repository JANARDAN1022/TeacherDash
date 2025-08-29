const { app, BrowserWindow } = require("electron");
const path = require("path");

function createWindow() {
  const win = new BrowserWindow({
    width: 1200,
    height: 800,
    resizable: false,
    webPreferences: {
      preload: path.join(__dirname, "preload.js"),
    },
  });

  // Try dev server first, otherwise fall back to built file
  const http = require("http");
  const devUrl = "http://localhost:5173";
  const req = http.get(devUrl, (res) => {
    // if reachable, load dev server
    console.log("Dev server reachable, loading", devUrl);
    win.loadURL(devUrl).then(() => {
      try {
        win.webContents.openDevTools({ mode: "right" });
      } catch (e) {
        console.warn("openDevTools failed", e.message);
      }
    });
  });
  req.on("error", () => {
    // dev server not available, load local file
    const file = path.join(__dirname, "dist", "index.html");
    console.log("Dev server not reachable, loading file", file);
    win
      .loadFile(file)
      .catch((err) => console.error("Failed to load file", err.message));
  });
  req.setTimeout(1000, () => {
    req.abort();
  });
}

app.whenReady().then(createWindow);
app.on("window-all-closed", () => {
  if (process.platform !== "darwin") app.quit();
});
