const {
  app,
  BrowserWindow,
  ipcMain,
  dialog,
  session,
  protocol,
  net,
  Menu,
  shell,
  utilityProcess,
  screen,
} = require("electron");
const path = require("path");
const fs = require("fs");
const os = require("os");
const { pathToFileURL } = require("url");
const updater = require("./updater");

let mainWindow = null;
let isQuitting = false;

const PRELOAD_PATH = path.join(__dirname, "preload.js");
const SETTINGS_FILE = path.join(app.getPath("userData"), "app-settings.json");

// The in-app updater installs releases of MY fork (see app/updater.js for what it does to the files).
const UPDATE_REPO = "Wolowolf/PenguinMod-NEWdesktop";
const UPDATE_ASSET = "win-unpacked.zip";
const LEFTOVERS_FILE = path.join(app.getPath("userData"), "update-leftovers.json");
let updateInProgress = false;

// The offline library (Kenney, game-icons.net, sound generators), served at
// https://studio.penguinmod.com/__library__/. It sits next to the app in resources/offline-library,
// outside resources/app, so app updates don't download it again; app/offline-library.json says which
// version this app needs. PMDESKTOP_LIBRARY_DIR points elsewhere (the local test uses it).
const LIBRARY_DIR = process.env.PMDESKTOP_LIBRARY_DIR || path.join(process.resourcesPath, "offline-library");
const LIBRARY_PREFIX = "/__library__/";

// The Electron zip the packager makes Windows programs with, served at
// https://studio.penguinmod.com/__packager-electron__/. Like the offline library it sits in
// resources/packager-electron, has its own release (app/packager-electron.json) and is downloaded once.
// PMDESKTOP_PACKAGER_ELECTRON_DIR points elsewhere (the local test uses it).
const ELECTRON_DIR = process.env.PMDESKTOP_PACKAGER_ELECTRON_DIR || path.join(process.resourcesPath, "packager-electron");
const ELECTRON_PREFIX = "/__packager-electron__/";
// Offline text to speech (onnxruntime-web, voices, models), served at
// https://studio.penguinmod.com/__speech__/<pack>/. Each pack is downloaded on its own the first
// time a project needs it (app/speech-models.json). PMDESKTOP_SPEECH_DIR points elsewhere (the local test uses it).
const SPEECH_DIR = process.env.PMDESKTOP_SPEECH_DIR || path.join(process.resourcesPath, "speech-models");
const SPEECH_PREFIX = "/__speech__/";

// The offline packager (CI builds it from the Wolowolf/PenguinMod-Packager fork with the editor's
// own VM and Render), at the address the editor's "Package project" button opens.
const PACKAGER_PATH = "/PenguinMod-Packager";

const folders = {
  editor: path.join(__dirname, "build"),
  packager: path.join(__dirname, "PenguinMod-Packager"),
  turbowarp: path.join(__dirname, "TurboWarp-ExtensionsGallery"),
  penguinmod: path.join(__dirname, "PenguinMod-ExtensionsGallery"),
  sharkpools: path.join(__dirname, "SharkPools-Extensions"),
};

function getNodeJSSetting() {
  try {
    if (fs.existsSync(SETTINGS_FILE)) {
      const data = JSON.parse(fs.readFileSync(SETTINGS_FILE, "utf8"));
      return data.__I_KNOW_WHAT_IM_DOING_CLANKER_SO_DANGEROUSLY_ENABLE_NODEJS__ || false;
    }
  } catch (err) {
    console.error("[Settings] Load error:", err);
  }
  return false;
}

function getLocalFile(url) {
  const parsed = new URL(url);
  const pathClean = parsed.pathname.replace(/^\/+/, "");

  if (/^https:\/\/extensions\.turbowarp\.org\//.test(url)) {
    return path.join(folders.turbowarp, pathClean);
  }
  if (/^https:\/\/extensions\.penguinmod\.com\//.test(url)) {
    return path.join(folders.penguinmod, pathClean);
  }
  if (/^https:\/\/sharkpool-sp\.github\.io\/SharkPools-Extensions/.test(url)) {
    const localPath = parsed.pathname.replace(/^\/SharkPools-Extensions\/?/, "");
    return path.join(folders.sharkpools, localPath);
  }
  if (/^https:\/\/sharkpools-extensions\.vercel\.app\//.test(url)) {
    return path.join(folders.sharkpools, pathClean);
  }
  if (/^https:\/\/raw\.githubusercontent\.com\/SharkPool-SP\/SharkPools-Extensions\/refs\/heads\/main\//.test(url)) {
    const localPath = parsed.pathname.replace(/^\/SharkPools-Extensions\/refs\/heads\/main\/?/, "");
    return path.join(folders.sharkpools, localPath);
  }
  return null;
}

// ---- in-app updater ------------------------------------------------------------------------

// The folder the app is installed in (where "PenguinMod Desktop.exe" is), or null if this copy
// can't be updated in place (running from source, not Windows, unexpected layout).
function getInstallDir() {
  if (!app.isPackaged || process.platform !== "win32") return null;
  const dir = path.dirname(process.execPath);
  const expected = path.join(dir, "resources", "app", "app");
  if (path.resolve(__dirname).toLowerCase() !== expected.toLowerCase()) return null;
  return dir;
}

// Written by the CI build: which release this copy of the app was built as.
function readBuildInfo() {
  try {
    return JSON.parse(fs.readFileSync(path.join(__dirname, "build-info.json"), "utf8"));
  } catch {
    return null;
  }
}

function sendUpdateProgress(phase, percent, text) {
  for (const win of editorWindows) {
    try {
      if (!win.isDestroyed()) win.webContents.send("update-progress", { phase, percent, text });
    } catch { }
  }
}

// quiet = the check made at start: only the "An update is available" question is shown, everything else stays silent.
async function runUpdateCheck(win, quiet) {
  if (updateInProgress) return;
  const say = (type, message, detail) => {
    if (!quiet) dialog.showMessageBoxSync(win, { type, buttons: ["OK"], message, detail, noLink: true });
  };

  const installDir = getInstallDir();
  if (!installDir) {
    say("info", "Updates are only available in the installed Windows app.",
      "This copy isn't running from an installed (or unzipped) build, so it can't be updated in place.");
    return;
  }

  updateInProgress = true;
  const tmpZip = path.join(os.tmpdir(), `penguinmod-update-${process.pid}.zip`);
  try {
    const res = await net.fetch(`https://api.github.com/repos/${UPDATE_REPO}/releases?per_page=30`, {
      headers: { Accept: "application/vnd.github+json" },
    });
    if (!res.ok) {
      throw new Error(`GitHub answered HTTP ${res.status}` + (res.status === 403 ? " (too many requests, try again later)." : "."));
    }
    const found = updater.pickRelease(await res.json(), UPDATE_REPO, UPDATE_ASSET);
    if (!found) {
      say("info", "No update found.", `There is no finished release with ${UPDATE_ASSET} in ${UPDATE_REPO} yet.`);
      return;
    }
    const { release, asset } = found;
    const current = readBuildInfo();
    if (current && current.tag === release.tag_name) {
      if (quiet) return;
      const offeredLibrary = await offerLibrary(win, installDir);
      const offeredElectron = await offerElectron(win, installDir);
      if (offeredLibrary || offeredElectron) return;
      say("info", "You're up to date.", `Installed build: ${release.tag_name}`);
      return;
    }

    const mb = (asset.size / 1024 / 1024).toFixed(0);
    const choice = dialog.showMessageBoxSync(win, {
      type: "question",
      buttons: ["Install update", "Cancel"],
      defaultId: 0,
      cancelId: 1,
      noLink: true,
      message: "An update is available.",
      detail:
        `New build: ${release.tag_name}\n` +
        `Installed: ${current ? current.tag : "unknown"}\n` +
        `Download size: about ${mb} MB\n` +
        "(plus, only if this update needs a newer one: the offline library, about 180 MB, " +
        "and the packager's Electron, about 92 MB)\n\n" +
        "The app will restart when it is done. Save your project first; unsaved changes are lost. " +
        "Your settings and saved files are not touched.",
    });
    if (choice !== 0) return;

    updater.assertWritable(installDir);
    await updater.downloadFile(net.fetch.bind(net), asset.browser_download_url, tmpZip, {
      expectedSize: asset.size,
      expectedDigest: asset.digest || "",
      onProgress: sendUpdateProgress,
    });
    // The offline library first: the running (old) app doesn't use it, so a new one can be put in place
    // safely. If this fails, nothing of the app is changed.
    const libraryPin = await updater.libraryPinFromZip(tmpZip);
    if (updater.libraryNeeded(installDir, libraryPin)) await installLibrary(installDir, libraryPin);
    const electronPin = await updater.electronPinFromZip(tmpZip);
    if (updater.electronNeeded(installDir, electronPin)) await installElectron(installDir, electronPin);
    updater.cleanupLeftovers(LEFTOVERS_FILE, installDir);
    const result = await updater.applyUpdateFromZip(tmpZip, installDir, {
      exeName: path.basename(process.execPath),
      leftoversFile: LEFTOVERS_FILE,
      onProgress: sendUpdateProgress,
    });

    sendUpdateProgress("done");
    say("info", "Update installed.",
      `${result.changed} file(s) replaced, ${result.added} added, ${result.removed} removed.\nThe app will restart now.`);
    isQuitting = true;
    app.relaunch();
    app.exit(0);
  } catch (err) {
    console.error("[updater] failed", err);
    sendUpdateProgress("done");
    say("error", "The update failed.", String((err && err.message) || err));
  } finally {
    updateInProgress = false;
    try { fs.unlinkSync(tmpZip); } catch { }
  }
}

function cleanupOldUpdateFiles() {
  const installDir = getInstallDir();
  if (!installDir) return;
  try { updater.cleanupLeftovers(LEFTOVERS_FILE, installDir); } catch { }
  try { updater.cleanupLibraryLeftovers(installDir); } catch { }
}

// Downloads the offline library this app needs from the fork's release and puts it in place.
async function installLibrary(installDir, pin) {
  const tmpZip = path.join(os.tmpdir(), `penguinmod-library-${process.pid}.zip`);
  try {
    await updater.downloadFile(net.fetch.bind(net), updater.libraryUrl(UPDATE_REPO, pin), tmpZip, {
      expectedSize: pin.size || 0,
      expectedDigest: pin.sha256 ? `sha256:${pin.sha256}` : "",
      onProgress: sendUpdateProgress,
    });
    await updater.installLibraryFromZip(tmpZip, installDir, pin, sendUpdateProgress);
  } finally {
    try { fs.unlinkSync(tmpZip); } catch { }
  }
}

// If this app's offline library is missing or out of date (for example after updating from a version
// that didn't have one), offers to download it. Returns false only when nothing was needed.
async function offerLibrary(win, installDir) {
  const pin = updater.readLibraryPin(path.join(__dirname, "offline-library.json"));
  if (!updater.libraryNeeded(installDir, pin)) return false;
  const choice = dialog.showMessageBoxSync(win, {
    type: "question",
    buttons: ["Download", "Not now"],
    defaultId: 0,
    cancelId: 1,
    noLink: true,
    message: "The offline library is missing or out of date.",
    detail:
      "It holds the Kenney sprites, backdrops and sounds, the game-icons.net icons and the sound generators " +
      `used by the libraries.\nDownload size: about ${Math.round((pin.size || 0) / 1048576)} MB, only once.`,
  });
  if (choice !== 0) return true;
  updater.assertWritable(installDir);
  await installLibrary(installDir, pin);
  sendUpdateProgress("done");
  dialog.showMessageBoxSync(win, { type: "info", buttons: ["OK"], noLink: true, message: "The offline library is installed." });
  return true;
}

// Downloads the packager's Electron zip this app needs from the fork's release and puts it in place.
async function installElectron(installDir, pin) {
  const tmpFile = path.join(os.tmpdir(), `penguinmod-electron-${process.pid}.zip`);
  try {
    await updater.downloadFile(net.fetch.bind(net), updater.libraryUrl(UPDATE_REPO, pin), tmpFile, {
      expectedSize: pin.size || 0,
      expectedDigest: pin.sha256 ? `sha256:${pin.sha256}` : "",
      onProgress: sendUpdateProgress,
    });
    updater.installElectronFile(tmpFile, installDir, pin);
  } finally {
    try { fs.unlinkSync(tmpFile); } catch { }
  }
}

// If the packager's Electron is missing or out of date (an app updated by an updater from before
// Session 30 has none), offers to download it. Returns false only when nothing was needed.
async function offerElectron(win, installDir) {
  const pin = updater.readLibraryPin(path.join(__dirname, "packager-electron.json"));
  if (!updater.electronNeeded(installDir, pin)) return false;
  const choice = dialog.showMessageBoxSync(win, {
    type: "question",
    buttons: ["Download", "Not now"],
    defaultId: 0,
    cancelId: 1,
    noLink: true,
    message: "The packager's Electron is missing or out of date.",
    detail:
      "The packager needs it to make Windows programs (\"Electron Windows application\"); HTML and zip " +
      `don't.\nDownload size: about ${Math.round((pin.size || 0) / 1048576)} MB, only once.`,
  });
  if (choice !== 0) return true;
  updater.assertWritable(installDir);
  await installElectron(installDir, pin);
  sendUpdateProgress("done");
  dialog.showMessageBoxSync(win, { type: "info", buttons: ["OK"], noLink: true,
    message: "The packager's Electron is installed.", detail: "Click \"Package\" in the packager again." });
  return true;
}

// The packager asked for an Electron zip the app doesn't have: offer the download (after the
// request has been answered, so the packager isn't left waiting).
function offerElectronOnRequest() {
  const installDir = getInstallDir();
  if (!installDir || updateInProgress) return;
  updateInProgress = true;
  setTimeout(async () => {
    const win = BrowserWindow.getFocusedWindow() || mainWindow;
    try {
      await offerElectron(win, installDir);
    } catch (err) {
      console.error("[packager-electron] failed", err);
      sendUpdateProgress("done");
      dialog.showMessageBoxSync(win, { type: "error", buttons: ["OK"], noLink: true,
        message: "The packager's Electron could not be installed.", detail: String((err && err.message) || err) });
    } finally {
      updateInProgress = false;
    }
  }, 0);
}

// Offline text to speech and dictation ask for the packs a project needs (/__speech__/install?packs=a,b): offers
// to download the missing ones (app/speech-models.json) and answers {ok} once they are in place.
async function installSpeechPacksOnRequest(names) {
  const pin = (() => {
    try { return JSON.parse(fs.readFileSync(path.join(__dirname, "speech-models.json"), "utf8")); } catch { return null; }
  })();
  if (!pin || !pin.packs || names.some((name) => !Object.hasOwn(pin.packs, name))) return { ok: false, reason: "unknown" };
  const missing = names.filter((name) => updater.speechPackNeeded(SPEECH_DIR, name, pin.packs[name]));
  if (!missing.length) return { ok: true };
  if (updateInProgress) return { ok: false, reason: "busy" };
  updateInProgress = true;
  const win = BrowserWindow.getFocusedWindow() || mainWindow;
  try {
    const size = missing.reduce((sum, name) => sum + pin.packs[name].size, 0);
    const choice = dialog.showMessageBoxSync(win, {
      type: "question",
      buttons: ["Download", "Not now"],
      defaultId: 0,
      cancelId: 1,
      noLink: true,
      message: "Offline speech needs files that are not downloaded yet.",
      detail: `${missing.join(", ")}\nDownload size: about ${Math.round(size / 1048576)} MB, only once. ` +
        "After that, speech works offline.",
    });
    if (choice !== 0) return { ok: false, reason: "declined" };
    fs.mkdirSync(SPEECH_DIR, { recursive: true });
    fs.accessSync(SPEECH_DIR, fs.constants.W_OK);
    for (const name of missing) {
      await updater.installSpeechPack(net.fetch.bind(net), UPDATE_REPO, pin.packs[name].tag, SPEECH_DIR, name, pin.packs[name], sendUpdateProgress);
    }
    sendUpdateProgress("done");
    return { ok: true };
  } catch (err) {
    console.error("[speech-models] failed", err);
    sendUpdateProgress("done");
    dialog.showMessageBoxSync(win, { type: "error", buttons: ["OK"], noLink: true,
      message: "The speech files could not be downloaded.", detail: String((err && err.message) || err) });
    return { ok: false, reason: "failed" };
  } finally {
    updateInProgress = false;
  }
}

// "Make a speech sound" with Loudkit: runs in its own process (loudkit-host.js) from the speech
// packs loudkit-engine (Loudkit's code + onnxruntime-node), loudkit-turbo or loudkit-natural (the
// models) and loudkit-cloning (voice cloning).
let loudkitHost = null;
let loudkitNextId = 1;
const loudkitJobs = new Map();
function loudkitSpeak(job) {
  if (!loudkitHost) {
    loudkitHost = utilityProcess.fork(path.join(__dirname, "loudkit-host.js"), [], { serviceName: "Loudkit speech" });
    loudkitHost.on("message", (reply) => {
      const pending = loudkitJobs.get(reply.id);
      if (!pending) return;
      loudkitJobs.delete(reply.id);
      if (reply.error) pending.reject(new Error(reply.error));
      else pending.resolve(reply);
    });
    loudkitHost.on("exit", () => {
      loudkitHost = null;
      for (const pending of loudkitJobs.values()) pending.reject(new Error("The Loudkit process stopped."));
      loudkitJobs.clear();
    });
  }
  const id = loudkitNextId++;
  return new Promise((resolve, reject) => {
    loudkitJobs.set(id, { resolve, reject });
    loudkitHost.postMessage(Object.assign({ id, engineDir: path.join(SPEECH_DIR, "loudkit-engine"), speechDir: SPEECH_DIR }, job));
  });
}

async function offerLibraryAtStart(win) {
  const installDir = getInstallDir();
  if (!installDir || updateInProgress) return;
  updateInProgress = true;
  try {
    await offerLibrary(win, installDir);
  } catch (err) {
    console.error("[library] failed", err);
    sendUpdateProgress("done");
    dialog.showMessageBoxSync(win, { type: "error", buttons: ["OK"], noLink: true,
      message: "The offline library could not be installed.", detail: String((err && err.message) || err) });
  } finally {
    updateInProgress = false;
  }
}

// No menu bar: the update question is asked at start instead (createWindow).
function setupAppMenu() {
  Menu.setApplicationMenu(null);
}

// shitty patch because for some reason using data uris in project_url param errors here
const pendingLocalFiles = new Map();
let localFileCount = 0;

function storeLocalFile(filePath) {
  const buf = fs.readFileSync(filePath);
  const id = `localfile-${Date.now()}-${localFileCount++}`;
  pendingLocalFiles.set(id, buf);
  localFilePaths.set(id, filePath);
  return `https://studio.penguinmod.com/__localfile__/${id}`;
}

// ---- saving back to a project opened from Explorer ------------------------------------
// A project opened by double-click comes in by address, so the editor has no file to save to and
// Save asked for a place. The window that loaded it claims its path once ("pm-opened-file"), and its
// Save then writes there: the bytes go to a "<file>.<n>.saving" file next to it, which replaces the
// project only once it is complete (a failed or cancelled save leaves the old file as it was). Each save
// has its own number <n>, so two saves at once (Ctrl+S twice, two windows on one file) never mix their
// bytes: the one that finishes last wins. Only the claiming window can write, and only to that one path.
const localFilePaths = new Map(); // address id -> path, until a window claims it
const openedFiles = new Map(); // webContents id -> path of the project it opened
const openedFileSaves = new Map(); // save number -> { sender, handle, temp, target } of a save being written
let openedFileSaveCount = 0;
const openedFileReplacing = new Map(); // path -> the replace running on it (replaces of one file run one after another)

// Puts a finished save in place of the project. Windows refuses a rename while the file is busy (another
// save replacing it, a virus scanner or the search indexer reading it): tried again for about a second.
// A read-only file stays refused (EPERM every time) and gives the editor's "could not save" alert.
function replaceOpenedFile(temp, target) {
  const run = (openedFileReplacing.get(target) || Promise.resolve()).catch(() => { }).then(async () => {
    for (let attempt = 0; ; attempt++) {
      try {
        return await fs.promises.rename(temp, target);
      } catch (err) {
        if (attempt >= 10 || !["EPERM", "EBUSY", "EACCES"].includes(err.code)) throw err;
        await new Promise(resolve => setTimeout(resolve, 100));
      }
    }
  });
  openedFileReplacing.set(target, run);
  run.catch(() => { }).then(() => { if (openedFileReplacing.get(target) === run) openedFileReplacing.delete(target); });
  return run;
}

function openedFileSave(event, saveId) {
  const save = openedFileSaves.get(saveId);
  if (!save || save.sender !== event.sender.id) throw new Error("No such save in progress");
  return save;
}

async function endOpenedFileSave(saveId, keep) {
  const save = openedFileSaves.get(saveId);
  if (!save) return;
  openedFileSaves.delete(saveId);
  await save.handle.close().catch(() => { });
  try {
    if (keep) return await replaceOpenedFile(save.temp, save.target);
  } catch (err) {
    await fs.promises.rm(save.temp, { force: true }).catch(() => { });
    throw err; // the editor shows its "could not save" alert; the old file stays as it was
  }
  await fs.promises.rm(save.temp, { force: true }).catch(() => { });
}

ipcMain.handle("pm-opened-file", (event, url) => {
  const id = String(url).split("/__localfile__/")[1];
  const filePath = id && localFilePaths.get(id);
  if (!filePath) return null;
  localFilePaths.delete(id);
  openedFiles.set(event.sender.id, filePath);
  return path.basename(filePath);
});
ipcMain.handle("pm-opened-file-begin", async (event) => {
  const target = openedFiles.get(event.sender.id);
  if (!target) throw new Error("No opened project file");
  const saveId = ++openedFileSaveCount;
  const temp = `${target}.${saveId}.saving`;
  const handle = await fs.promises.open(temp, "w");
  openedFileSaves.set(saveId, { sender: event.sender.id, handle, temp, target });
  return saveId;
});
ipcMain.handle("pm-opened-file-write", async (event, saveId, data) => {
  await openedFileSave(event, saveId).handle.write(Buffer.from(data.buffer, data.byteOffset, data.byteLength));
});
ipcMain.handle("pm-opened-file-end", (event, saveId, keep) => {
  openedFileSave(event, saveId);
  return endOpenedFileSave(saveId, !!keep);
});

// ---- game login (Google Sign-in extension) ----------------------------------------
// Opens a Google login page in the user's own browser and waits on this PC
// (http://127.0.0.1) for the page the login sends the user back to (OAuth "loopback" redirect).
// A redirect_uri without a port gets a free one. Answers {redirectUri, params} or {error}.
// The same helper is in the packager's template for packaged desktop games.
const LOGIN_PAGES = [
  { host: "accounts.google.com", path: "/o/oauth2/" },
];
let stopLogin = null;
ipcMain.handle("pm-login-loopback", (event, authUrl) => new Promise((resolve) => {
  if (stopLogin) stopLogin({ error: "another login started" });
  let auth, redirect;
  try {
    auth = new URL(String(authUrl));
    redirect = new URL(auth.searchParams.get("redirect_uri") || "");
  } catch (_) {
    resolve({ error: "bad login address" });
    return;
  }
  if (auth.protocol !== "https:" || !LOGIN_PAGES.some((p) => auth.host === p.host && auth.pathname.startsWith(p.path))) {
    resolve({ error: "not a Google login page" });
    return;
  }
  if (redirect.protocol !== "http:" || !["127.0.0.1", "localhost", "[::1]"].includes(redirect.hostname)) {
    resolve({ error: "the return address must start with http://127.0.0.1" });
    return;
  }
  const http = require("http");
  let timer = null;
  const server = http.createServer((req, res) => {
    const url = new URL(req.url, redirect.origin);
    if (url.pathname !== redirect.pathname) {
      res.writeHead(404);
      res.end();
      return;
    }
    res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
    res.end('<!doctype html><meta charset="utf-8"><title>Login</title>' +
      '<p style="font:16px sans-serif;margin:40px">Done. You can close this tab and go back to the game.</p>');
    finish({ redirectUri: redirect.href, params: Object.fromEntries(url.searchParams) });
    const win = BrowserWindow.fromWebContents(event.sender);
    if (win && !win.isDestroyed()) {
      if (win.isMinimized()) win.restore();
      win.focus();
    }
  });
  const finish = (answer) => {
    if (stopLogin !== finish) return;
    stopLogin = null;
    clearTimeout(timer);
    server.close();
    resolve(answer);
  };
  stopLogin = finish;
  server.on("error", (err) => finish({ error: err.code === "EADDRINUSE" ? `port ${redirect.port} is already in use` : String(err.message || err) }));
  timer = setTimeout(() => finish({ error: "timed out" }), 5 * 60 * 1000);
  const host = redirect.hostname === "[::1]" ? "::1" : "127.0.0.1";
  server.listen(Number(redirect.port) || 0, host, () => {
    if (!redirect.port) {
      redirect.port = String(server.address().port);
      auth.searchParams.set("redirect_uri", redirect.href);
    }
    shell.openExternal(auth.href).catch((err) => finish({ error: String(err.message || err) }));
  });
}));
ipcMain.handle("pm-login-cancel", () => {
  if (stopLogin) stopLogin({ error: "cancelled" });
});

// ---- asset libraries: key sign-up pages and downloads ----------------------------------------

// Only these pages (where the library keys are made) can be opened in the user's own browser.
const KEY_PAGES = ["pixabay.com", "pro.europeana.eu", "www.europeana.eu", "api.openverse.org", "docs.openverse.org"];
ipcMain.on("pm-window-control", (event, action) => {
  const win = BrowserWindow.fromWebContents(event.sender);
  if (!win || win.isDestroyed()) return;
  if (action === "minimize") win.minimize();
  else if (action === "fullscreen") win.setFullScreen(!win.isFullScreen());
  else if (action === "close") win.close();
});

// ---- "Stage on second screen" addon: the editor's stage, moved full screen onto another display --------
// The addon opens window.open("", STAGE_FEED_NAME) and moves the stage into it; this side only
// places that window (borderless, full screen, on a display the editor is not on) and reports the displays.
const STAGE_FEED_NAME = "pm-stage-feed";
const stageFeeds = new Map(); // feed window -> the editor window that opened it
function otherDisplay(editorWin) {
  const here = screen.getDisplayMatching(editorWin.getBounds());
  return screen.getAllDisplays().find(d => d.id !== here.id) || null;
}
function sendDisplayCount() {
  const count = screen.getAllDisplays().length;
  for (const win of editorWindows) if (!win.isDestroyed()) win.webContents.send("pm-display-count", count);
}
ipcMain.handle("pm-display-count", () => screen.getAllDisplays().length);
function setupStageFeedDisplays() {
  screen.on("display-added", sendDisplayCount);
  screen.on("display-removed", (_event, gone) => {
    // A feed whose screen was unplugged closes instead of jumping onto the editor's screen.
    for (const [feed, editor] of stageFeeds) {
      if (feed.isDestroyed()) continue;
      const b = gone.bounds, f = feed.getBounds();
      if (f.x >= b.x && f.y >= b.y && f.x < b.x + b.width && f.y < b.y + b.height) feed.close();
      else if (!editor.isDestroyed() && screen.getDisplayMatching(f).id === screen.getDisplayMatching(editor.getBounds()).id) feed.close();
    }
    sendDisplayCount();
  });
}
function openStageFeed(editorWin, feed) {
  stageFeeds.set(feed, editorWin);
  feed.on("closed", () => stageFeeds.delete(feed));
  editorWin.once("closed", () => { if (!feed.isDestroyed()) feed.close(); });
  feed.setMenuBarVisibility(false);
  // Shown without taking the keyboard from the editor; clicking it gives it the keyboard for playing.
  feed.showInactive();
  feed.setFullScreen(true);
}

ipcMain.handle("pm-open-external", async (_event, url) => {
  try {
    const u = new URL(url);
    if (u.protocol === "https:" && KEY_PAGES.includes(u.host)) {
      await shell.openExternal(u.href);
      return true;
    }
  } catch (_) { }
  return false;
});

// Downloads a picture or a sound for the libraries when its site doesn't allow pages to (no CORS) or
// doesn't answer the page. Only images and audio, at most 40 MB and 30 s, in a separate session
// without this app's cookies. With `range` ("bytes=<from>-<to>", at most 256 KB) only that part of the
// file, e.g. short samples of a song for its waveform colours; `total` is then the file's whole size. net.request, not fetch: Electron's fetch gets stuck (no answer, an error
// in the log) when a server sends a header with non-English letters, e.g. a museum's file name.
const MAX_ASSET_BYTES = 40 * 1024 * 1024;
const ASSET_TIMEOUT = 30000;
const MAX_RANGE_BYTES = 256 * 1024;
let assetSession = null;
ipcMain.handle("pm-fetch-bytes", (_event, url, range) => new Promise((resolve) => {
  let u;
  try {
    u = new URL(url);
  } catch (_) {
    resolve({ ok: false, status: 0 });
    return;
  }
  if (u.protocol !== "https:" && u.protocol !== "http:") {
    resolve({ ok: false, status: 0 });
    return;
  }
  const part = typeof range === "string" ? /^bytes=(\d{1,10})-(\d{1,10})$/.exec(range) : null;
  if (range !== undefined && range !== null && (!part || +part[2] < +part[1] || +part[2] - +part[1] >= MAX_RANGE_BYTES)) {
    resolve({ ok: false, status: 0 });
    return;
  }
  if (!assetSession) {
    assetSession = session.fromPartition("pm-asset-downloads");
    // The upstream servers are refused here too (also when a download is redirected to one).
    assetSession.webRequest.onBeforeRequest((details, callback) => callback({ cancel: isUpstreamUrl(details.url) }));
  }
  const req = net.request({ url: u.href, session: assetSession });
  if (part) req.setHeader("Range", range);
  const timer = setTimeout(() => finish({ ok: false, status: 408 }), ASSET_TIMEOUT);
  let finished = false;
  function finish(result) {
    if (finished) return;
    finished = true;
    clearTimeout(timer);
    if (!result.ok) req.abort();
    resolve(result);
  }
  req.on("response", (res) => {
    const header = (name) => String([].concat(res.headers[name] || "")[0]);
    const type = header("content-type");
    if (res.statusCode < 200 || res.statusCode > 299 || !/^(image|audio)\//i.test(type) ||
      (part && res.statusCode !== 206)) { // a server that ignores the range would send the whole file
      finish({ ok: false, status: res.statusCode });
      return;
    }
    const total = part ? Number((/\/(\d+)$/.exec(header("content-range")) || [])[1]) || 0 : 0;
    if (+(header("content-length") || 0) > MAX_ASSET_BYTES) {
      finish({ ok: false, status: 413 });
      return;
    }
    const chunks = [];
    let size = 0;
    res.on("data", (chunk) => {
      size += chunk.length;
      if (size > MAX_ASSET_BYTES) finish({ ok: false, status: 413 });
      else chunks.push(chunk);
    });
    res.on("end", () => {
      const buf = Buffer.concat(chunks);
      finish({ ok: true, status: res.statusCode, type, total, data: buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.length) });
    });
    res.on("error", () => finish({ ok: false, status: 0 }));
  });
  req.on("error", () => finish({ ok: false, status: 0 }));
  req.end();
}));

// Openverse and Pixabay say in each answer how much of their request limit is left, but don't let
// pages read it: these answers get an Access-Control-Expose-Headers entry for the library's counter.
const LIMIT_HOSTS = ["api.openverse.org", "pixabay.com"];
function exposeLimitHeaders(res) {
  const names = [];
  res.headers.forEach((_value, name) => {
    if (/ratelimit/i.test(name)) names.push(name);
  });
  if (!names.length) return res;
  const headers = new Headers(res.headers);
  const exposed = headers.get("access-control-expose-headers");
  headers.set("access-control-expose-headers", (exposed ? exposed + ", " : "") + names.join(", "));
  const noBody = [101, 204, 205, 304].includes(res.status);
  return new Response(noBody ? null : res.body, { status: res.status, statusText: res.statusText, headers });
}

// The editor's Extensions tab reads the offline galleries' extension lists (section 46), which come
// from other addresses than the editor's: their files say every page may read them.
function allowAnyReader(res) {
  const headers = new Headers(res.headers);
  headers.set("access-control-allow-origin", "*");
  return new Response(res.body, { status: res.status, statusText: res.statusText, headers });
}

// A file of the offline library, the packager or its Electron, or 404 (never the internet). Paths
// can't leave `dir`.
function serveFolderFile(dir, encodedPath) {
  try {
    const parts = encodedPath.split("/").map(decodeURIComponent);
    if (parts.some((p) => !p || p === "." || p === ".." || /[\\\0]/.test(p))) throw new Error("bad path");
    const base = path.resolve(dir);
    const filePath = path.resolve(base, ...parts);
    if (filePath.startsWith(base + path.sep) && fs.statSync(filePath).isFile()) {
      return net.fetch(pathToFileURL(filePath).href);
    }
  } catch (_) { }
  return new Response("Not found", { status: 404 });
}

// The packager page uses relative links, so its address without the final "/" is sent to the one
// with it; a folder address gets the folder's index.html.
function servePackagerFile(url) {
  if (url.pathname === PACKAGER_PATH) {
    return Response.redirect(`https://${url.host}${PACKAGER_PATH}/${url.search}`, 301);
  }
  let rest = url.pathname.slice(PACKAGER_PATH.length + 1);
  if (!rest || rest.endsWith("/")) rest += "index.html";
  return Promise.resolve(serveFolderFile(folders.packager, rest)).then(isolatePackager);
}

// Section 358: the packager page is cross-origin isolated on its own (Document-Isolation-Policy keeps
// window.opener, which "import_from" needs; COOP would cut it), so its image compression can use
// SharedArrayBuffer and Basis' threaded encoder. "credentialless": other sites' files still load, without cookies.
function isolatePackager(res) {
  const headers = new Headers(res.headers);
  headers.set("document-isolation-policy", "isolate-and-credentialless");
  return new Response(res.body, { status: res.status, statusText: res.statusText, headers });
}

function isPackagerPage(url) {
  try {
    const parsed = new URL(url);
    return parsed.host === "studio.penguinmod.com" && parsed.pathname.startsWith(PACKAGER_PATH);
  } catch (_) {
    return false;
  }
}

// ---- upstream servers ----------------------------------------------------------------------------
// The app never contacts the servers of the projects it is built from (PenguinMod, TurboWarp,
// SharkPool) or Scratch's. The addresses it serves itself (the editor at studio.penguinmod.com, the
// extension galleries) come from its own folders above; anything missing there is answered "blocked"
// instead of being fetched online. Online sources of the asset libraries (Openverse, Pixabay, ...) and
// other third parties are not affected. (The packager and its Electron zip are served by the app too.)
// To reverse: delete this block, its check in setupProtocol() and setupUpstreamBlock().
const UPSTREAM_DOMAINS = ["penguinmod.com", "turbowarp.org", "turbowarp.xyz", "scratch.mit.edu"];
const UPSTREAM_HOSTS = [
  "sharkpool-sp.github.io", "sharkpools-extensions.vercel.app",
  "penguinmod-extensions-gallery.vercel.app", "pm-bapi.vercel.app",
];
// raw.githubusercontent.com/<owner>/ and api.github.com/repos/<owner>/ (the SharkPool gallery asked
// GitHub for SharkPool's newest commits); api.github.com/repos/Wolowolf/ (the updater) is not affected.
const UPSTREAM_GITHUB_OWNERS = ["penguinmod", "turbowarp", "sharkpool-sp"];
function isUpstreamUrl(url) {
  let parsed;
  try {
    parsed = new URL(url);
  } catch (_) {
    return false;
  }
  const host = parsed.hostname.toLowerCase();
  if (UPSTREAM_HOSTS.includes(host)) return true;
  if (UPSTREAM_DOMAINS.some((domain) => host === domain || host.endsWith("." + domain))) return true;
  const pathParts = parsed.pathname.split("/");
  if (host === "raw.githubusercontent.com") {
    return UPSTREAM_GITHUB_OWNERS.includes((pathParts[1] || "").toLowerCase());
  }
  if (host === "api.github.com" && (pathParts[1] === "repos" || pathParts[1] === "users")) {
    return UPSTREAM_GITHUB_OWNERS.includes((pathParts[2] || "").toLowerCase());
  }
  return false;
}

// https is handled by setupProtocol(); this covers the other kinds of connection.
function setupUpstreamBlock() {
  session.defaultSession.webRequest.onBeforeRequest(
    { urls: ["http://*/*", "ws://*/*", "wss://*/*"] },
    (details, callback) => callback({ cancel: isUpstreamUrl(details.url) })
  );
}

function setupProtocol() {
  protocol.handle("https", (request) => {
    try {
      const url = new URL(request.url);

      if (url.host === "studio.penguinmod.com" && url.pathname.startsWith("/__localfile__/")) {
        const id = url.pathname.replace("/__localfile__/", "");
        const buf = pendingLocalFiles.get(id);
        if (buf) {
          pendingLocalFiles.delete(id);
          return new Response(buf, {
            headers: { "Content-Type": "application/octet-stream" }
          });
        }
        return new Response("Not found", { status: 404 });
      }
      if (url.host === "studio.penguinmod.com" && url.pathname.startsWith(LIBRARY_PREFIX)) {
        return serveFolderFile(LIBRARY_DIR, url.pathname.slice(LIBRARY_PREFIX.length));
      }
      if (url.host === "studio.penguinmod.com" &&
        (url.pathname === PACKAGER_PATH || url.pathname.startsWith(PACKAGER_PATH + "/"))) {
        return servePackagerFile(url);
      }
      if (url.host === "studio.penguinmod.com" && url.pathname.startsWith(ELECTRON_PREFIX)) {
        const res = serveFolderFile(ELECTRON_DIR, url.pathname.slice(ELECTRON_PREFIX.length));
        if (res instanceof Response && res.status === 404) offerElectronOnRequest();
        return res;
      }
      // The pack list (files, sizes) for the packager, which copies the files a project uses
      if (url.host === "studio.penguinmod.com" && url.pathname === SPEECH_PREFIX + "packs.json") {
        return new Response(fs.readFileSync(path.join(__dirname, "speech-models.json")), {
          headers: { "Content-Type": "application/json", "Cache-Control": "no-store" }
        });
      }
      if (url.host === "studio.penguinmod.com" && url.pathname === SPEECH_PREFIX + "install") {
        const names = (url.searchParams.get("packs") || "").split(",").filter(Boolean);
        return installSpeechPacksOnRequest(names).then((result) => new Response(JSON.stringify(result), {
          headers: { "Content-Type": "application/json", "Cache-Control": "no-store" }
        }));
      }
      // Loudkit speech (POST {text, model, voice or clone: {key, sampleRate, samples: base64 float32}, language, speed}):
      // answers the samples as float32 with X-Sample-Rate
      if (url.host === "studio.penguinmod.com" && url.pathname === SPEECH_PREFIX + "loudkit" && request.method === "POST") {
        return request.json()
          .then((job) => loudkitSpeak({ text: String(job.text).slice(0, 2000), voice: String(job.voice),
            model: job.model === "loudkit-natural" ? "loudkit-natural" : "loudkit-turbo",
            clone: job.clone ? { key: String(job.clone.key), sampleRate: Number(job.clone.sampleRate) || 24000,
              samples: (() => {
                const bytes = Buffer.from(String(job.clone.samples), "base64");
                return new Float32Array(bytes.buffer, bytes.byteOffset, Math.min(bytes.length >> 2, 30 * 48000)).slice();
              })() } : null,
            language: String(job.language), speed: Math.max(0.5, Math.min(2, Number(job.speed) || 1)) }))
          .then((r) => new Response(Buffer.from(r.samples.buffer, r.samples.byteOffset, r.samples.byteLength), {
            headers: { "Content-Type": "application/octet-stream", "X-Sample-Rate": String(r.sampleRate), "Cache-Control": "no-store" }
          }), (err) => new Response(JSON.stringify({ error: String((err && err.message) || err) }), {
            status: 500, headers: { "Content-Type": "application/json", "Cache-Control": "no-store" }
          }));
      }
      if (url.host === "studio.penguinmod.com" && url.pathname.startsWith(SPEECH_PREFIX)) {
        return serveFolderFile(SPEECH_DIR, url.pathname.slice(SPEECH_PREFIX.length));
      }
      const hostMap = {
        "studio.penguinmod.com": { dir: folders.editor, def: "editor.html" },
        "extensions.penguinmod.com": { dir: folders.penguinmod, def: "index.html" },
        "extensions.turbowarp.org": { dir: folders.turbowarp, def: "index.html" }
      };

      if (hostMap[url.host]) {
        const cfg = hostMap[url.host];
        let filename = url.pathname.replace(/^\/+/, "");
        if (!filename || filename === cfg.def) filename = cfg.def;

        const filePath = path.join(cfg.dir, filename);
        if (fs.existsSync(filePath) && fs.statSync(filePath).isFile()) {
          const fileUrl = new URL('file://' + filePath);
          fileUrl.search = url.search;
          fileUrl.hash = url.hash;
          if (url.host === "studio.penguinmod.com") return net.fetch(fileUrl.href);
          return net.fetch(fileUrl.href).then(allowAnyReader);
        }
      }

      if (["sharkpools-extensions.vercel.app", "sharkpool-sp.github.io"].includes(url.host)) {
        let filename = url.pathname.replace(/^\/+/, "");
        if (filename.startsWith("SharkPools-Extensions")) {
          filename = filename.replace("SharkPools-Extensions", "");
        }
        filename = filename.replace(/^\/+/, "");
        if (!filename) filename = "index.html";

        const filePath = path.join(folders.sharkpools, filename);
        const decoded = decodeURIComponent(filePath);
        if (fs.existsSync(decoded) && fs.statSync(decoded).isFile()) {
          const fileUrl = new URL('file://' + filePath);
          fileUrl.search = url.search;
          fileUrl.hash = url.hash;
          return net.fetch(fileUrl.href).then(allowAnyReader);
        }
      }

      const filePath = getLocalFile(request.url);
      if (filePath && fs.existsSync(filePath) && fs.statSync(filePath).isFile()) {
        const fileUrl = new URL('file://' + filePath);
        fileUrl.search = url.search;
        fileUrl.hash = url.hash;
        return net.fetch(fileUrl.href);
      }
      if (isUpstreamUrl(request.url)) {
        return new Response("Blocked: this app does not contact this server.", { status: 403 });
      }
      if (LIMIT_HOSTS.includes(url.host)) {
        return net.fetch(request, { bypassCustomProtocolHandlers: true }).then(exposeLimitHeaders);
      }
    } catch (err) {
      console.error(`[HTTPS Interceptor] Error parsing ${request.url}:`, err);
    }
    return net.fetch(request, { bypassCustomProtocolHandlers: true });
  });
}

function setupHeaderSpoofing() {
  session.defaultSession.webRequest.onHeadersReceived((details, callback) => {
    const headers = details.responseHeaders;
    delete headers["x-frame-options"];
    delete headers["X-Frame-Options"];
    callback({ responseHeaders: headers });
  });

  session.defaultSession.webRequest.onBeforeSendHeaders((details, callback) => {
    const { requestHeaders, url } = details;
    try {
      const parsedUrl = new URL(url);
      if (parsedUrl.host === "www.youtube.com" || parsedUrl.host === "www.youtube-nocookie.com") {
        requestHeaders["Origin"] = "https://penguinmod.com";
        requestHeaders["Referer"] = "https://penguinmod.com/";
      }
    } catch (_) { }
    callback({ requestHeaders });
  });
}

if (process.env.NOPROXY === "true") {
  app.commandLine.appendSwitch('no-proxy-server');
}
// Laptops with two graphics chips: draw the stage with the strong one.
app.commandLine.appendSwitch('force_high_performance_gpu');
// SharedArrayBuffer without cross-origin isolation: offline text to speech runs on several threads.
app.commandLine.appendSwitch('enable-features', 'SharedArrayBuffer');
// Scripts keep full speed when the screen turns off: Windows then counts the window as covered, and Chromium would treat the page as in the background.
app.commandLine.appendSwitch('disable-renderer-backgrounding');
// No clean-up just to give memory back, which paused a project that makes little garbage for 16-20 ms about 26 s after it started. Normal clean-ups still run when memory fills up.
app.commandLine.appendSwitch('js-flags', '--no-memory-reducer');

// One app process (Session 235): opening a project file while the app is open (double-clicking a .2DC) started a
// second copy, which couldn't use the first one's stored settings (their folder is locked by the first copy) and lost
// its own. Now the running app opens the file in a new window; starting the app again without a file shows its window.
const editorWindows = new Set();
let windowsMade = 0;
// The project file of a command line: the first argument that is an existing .2DC file (any letter case; switches,
// other files and the app folder of an unpackaged start are skipped).
function projectFileFromArgs(args, cwd) {
  for (const arg of args) {
    if (!arg || arg.startsWith("-") || !/\.2dc$/i.test(arg)) continue;
    const full = path.resolve(cwd || process.cwd(), arg);
    if (fs.statSync(full, { throwIfNoEntry: false })?.isFile()) return full;
  }
  return null;
}
const hasInstanceLock = app.requestSingleInstanceLock({ file: projectFileFromArgs(process.argv.slice(1)) });
if (!hasInstanceLock) {
  app.quit();
} else {
  app.on("second-instance", (_event, argv, workingDirectory, additionalData) => {
    const file = (additionalData && additionalData.file) || projectFileFromArgs(argv.slice(1), workingDirectory);
    app.whenReady().then(() => {
      const win = mainWindow;
      if (!file && win && !win.isDestroyed()) {
        if (win.isMinimized()) win.restore();
        win.focus();
      } else {
        createWindow(file);
      }
    });
  });
}

app.whenReady().then(() => {
  if (!hasInstanceLock) return;
  cleanupOldUpdateFiles();
  setupProtocol();
  setupUpstreamBlock();
  setupHeaderSpoofing();
  setupDialogs();
  setupAppMenu();
  setupStageFeedDisplays();
  createWindow(projectFileFromArgs(process.argv.slice(1)));
});

// This build is for packaged projects, not for the PenguinMod sharing website: links to the
// website and to Discord do nothing. (studio.penguinmod.com and extensions.penguinmod.com are
// the offline editor and extension gallery and keep working.)
const BLOCKED_HOSTS = [
  "penguinmod.com", "www.penguinmod.com", "projects.penguinmod.com", "docs.penguinmod.com",
  "discord.gg", "discord.com", "www.discord.com"
];
function isBlockedWebsite(url) {
  try {
    return BLOCKED_HOSTS.includes(new URL(url).host);
  } catch (_) {
    return false;
  }
}

// A page of the app itself, which gets no title bar (the same test is in preload.js). Not "about:blank" (the stage pop-out).
function isAppPage(url) {
  try {
    return new URL(url).host === "studio.penguinmod.com";
  } catch (_) {
    return false;
  }
}

app.on("web-contents-created", (_event, contents) => {
  contents.on("will-navigate", (event, url) => {
    if (isBlockedWebsite(url)) event.preventDefault();
  });
});

// A new editor window, with a project file or the default project. The first one also asks about updates.
function createWindow(fileToOpen) {
  const first = windowsMade++ === 0;
  if (first && getNodeJSSetting()) {
    const choice = dialog.showMessageBoxSync({
      type: "question",
      buttons: ["OK", "Cancel"],
      defaultId: 0,
      cancelId: 1,
      message: "WARNING!!!",
      detail: "You have the __I_KNOW_WHAT_IM_DOING_CLANKER_SO_DANGEROUSLY_ENABLE_NODEJS__ setting enabled in your setting file, this enables electron's nodejs functionality, this means that ANY PROJECTS OR UNSANDBOXED extensions have UNRESTRICTED ACCESS to your computer, nodejs can run commands, delete or create files without asking, and do tons of horrible stuff without you knowing about, please DO NOT load projects you DO NOT trust, as they can do ANYTHING!!!",
      noLink: true,
    }) === 0;
    if (!choice) app.quit();
  }

  // A later window opens a little below and to the right of the current one, so both can be seen.
  const near = BrowserWindow.getFocusedWindow() || mainWindow;
  const nearPosition = !first && near && !near.isDestroyed() && !near.isMaximized() && !near.isFullScreen() ? near.getPosition() : null;
  const win = new BrowserWindow({
    width: 1100,
    height: 800,
    ...(nearPosition ? { x: nearPosition[0] + 32, y: nearPosition[1] + 32 } : {}),
    // No title bar: the editor's blue menu bar carries minimise / full screen / close (see preload.js).
    frame: false,
    webPreferences: {
      nodeIntegration: getNodeJSSetting(),
      contextIsolation: !getNodeJSSetting(),
      sandbox: !getNodeJSSetting(),
      nativeWindowOpen: true,
      preload: PRELOAD_PATH,
      webSecurity: !getNodeJSSetting(),
      // Projects keep running at full speed when the window is covered or minimised.
      backgroundThrottling: false,
    },
  });
  editorWindows.add(win);
  if (!mainWindow) mainWindow = win;

  let startUrl = "";
  // Only an existing file is opened as a project (an unpackaged app started as "electron ." gets the folder ".").
  if (fileToOpen && fs.statSync(fileToOpen, { throwIfNoEntry: false })?.isFile()) {
    try {
      const projectUrl = storeLocalFile(fileToOpen);
      startUrl = `https://studio.penguinmod.com/editor.html?project_url=${encodeURIComponent(projectUrl)}`;
    } catch (err) {
      console.error("[main] Failed to load local project file:", err);
    }
  }
  win.loadURL(startUrl.length > 0 ? startUrl : "https://studio.penguinmod.com/editor.html");
  // Once the first editor (and a project given on the command line) has loaded: the update question first, then the offline library offer.
  if (first) {
    win.webContents.once("did-finish-load", () => setTimeout(async () => {
      await runUpdateCheck(win, true);
      if (!win.isDestroyed()) offerLibraryAtStart(win);
    }, 3000));
  }

  win.webContents.on("console-message", ({ level, message, lineNumber, sourceId, frame }) => {
    const prefix = `[renderer:${sourceId}:${lineNumber}]`;
    // Electron 44 gives the level as a word ("info", "warning", "error", "debug"), older versions as 0-3.
    if (level === "warning" || level === "error" || level >= 2) console.error(prefix, message);
    else console.log(prefix, message);
  });

  win.webContents.setWindowOpenHandler(({ url, frameName }) => {
    if (frameName === STAGE_FEED_NAME) {
      const display = url === "about:blank" ? otherDisplay(win) : null;
      if (!display) return { action: "deny" };
      const { x, y, width, height } = display.bounds;
      return {
        action: "allow",
        overrideBrowserWindowOptions: {
          x, y, width, height,
          frame: false,
          show: false,
          skipTaskbar: true,
          backgroundColor: "#000000",
          title: "Stage",
          webPreferences: { backgroundThrottling: false },
        },
      };
    }
    if (isBlockedWebsite(url)) return { action: "deny" };
    return {
      action: "allow",
      overrideBrowserWindowOptions: {
        // The app's own pages (addon settings, packager) draw their window buttons (preload.js); other sites keep Windows' title bar.
        frame: !isAppPage(url),
        webPreferences: {
          nodeIntegration: false,
          contextIsolation: true,
          sandbox: false,
          preload: PRELOAD_PATH,
          webSecurity: true
        }
      }
    };
  });

  win.webContents.on("did-create-window", (child, { frameName, url }) => {
    if (frameName === STAGE_FEED_NAME) openStageFeed(win, child);
    // packaging keeps full speed while another window is in front (section 358; the window option alone is ignored here)
    if (isPackagerPage(url)) child.webContents.setBackgroundThrottling(false);
  });

  const contentsId = win.webContents.id;
  win.on("closed", () => {
    editorWindows.delete(win);
    openedFiles.delete(contentsId);
    for (const [saveId, save] of openedFileSaves) if (save.sender === contentsId) endOpenedFileSave(saveId, false);
    if (mainWindow === win) mainWindow = editorWindows.values().next().value || null;
  });
  win.webContents.on('before-input-event', (event, input) => { // allow devtools with ctrl shift i, something breaks that here
    if (input.control && input.shift && input.key.toLowerCase() === 'i') {
      win.webContents.toggleDevTools();
      event.preventDefault();
    }
  });

  let isUnloadDialogOpen = false;
  win.webContents.on("will-prevent-unload", (event) => {
    if (isUnloadDialogOpen) return;
    isUnloadDialogOpen = true;

    const choice = dialog.showMessageBoxSync(win, {
      type: "warning",
      buttons: ["Leave", "Cancel"],
      defaultId: 0,
      cancelId: 1,
      message: "The page is trying to prevent unload. Do you want to leave?",
      detail: "Any unsaved changes may be lost.",
    });

    isUnloadDialogOpen = false;
    if (choice === 0) event.preventDefault();
  });
  return win;
}

app.on("before-quit", () => {
  isQuitting = true;
  for (const win of editorWindows) {
    if (!win.isDestroyed()) win.destroy();
  }
});

app.on("activate", () => {
  if (mainWindow) {
    mainWindow.show();
  } else if (hasInstanceLock) {
    createWindow(null);
  }
});

app.on("window-all-closed", () => {
  app.quit();
});

process.on("uncaughtException", (err) => console.error("[main] uncaughtException:", err));
process.on("unhandledRejection", (reason) => console.error("[main] unhandledRejection:", reason));

function setupDialogs() {
  ipcMain.on("electron-alert", (event, message, opts = {}) => {
    try {
      dialog.showMessageBoxSync(BrowserWindow.fromWebContents(event.sender), {
        type: opts.type || "info",
        buttons: ["OK"],
        defaultId: 0,
        message: String(message ?? ""),
        detail: opts.detail || undefined,
        noLink: true,
      });
    } catch (e) {
      console.error("[main] alert dialog fail", e);
    }
    event.returnValue = null;
  });

  ipcMain.on("electron-confirm", (event, message, opts = {}) => {
    try {
      const choice = dialog.showMessageBoxSync(BrowserWindow.fromWebContents(event.sender), {
        type: opts.type || "question",
        buttons: opts.buttons || ["OK", "Cancel"],
        defaultId: opts.defaultId === 1 ? 1 : 0,
        cancelId: opts.cancelId === 1 ? 1 : 1,
        message: String(message ?? ""),
        detail: opts.detail || undefined,
        noLink: true,
      });
      event.returnValue = choice === 0;
    } catch (e) {
      console.error("[main] confirm dialog fail", e);
      event.returnValue = false;
    }
  });

  ipcMain.on("electron-prompt-sync", (event, { message, defaultValue }) => {
    const parent = BrowserWindow.fromWebContents(event.sender);
    let result = null;

    const promptWindow = new BrowserWindow({
      width: 400,
      height: 150,
      parent,
      modal: true,
      show: false,
      frame: false,
      transparent: false,
      backgroundColor: "#ffffff",
      resizable: false,
      alwaysOnTop: true,
      webPreferences: { nodeIntegration: true, contextIsolation: false },
    });

    const escapeHtml = (s) => String(s ?? "").replace(/[&<>"'`]/g, c => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;", "`": "&#96;"
    })[c]);

    // basic custom prompts template
    const html = `
    <!DOCTYPE html>
    <html>
    <head><meta charset="UTF-8"><style>
    html, body { margin:0; height:100%; font-family:-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; background: transparent; }
    .wrapper { height:100%; display:flex; align-items:center; justify-content:center; padding:14px; box-sizing:border-box; }
    .dialog { width:100%; background:white; border-radius:12px; padding:18px; box-sizing:border-box; }
    .message { font-size:14px; margin-bottom:14px; line-height:1.45; max-height:90px; overflow:auto; }
    input { width:100%; padding:8px 10px; font-size:14px; border-radius:6px; border:1px solid #ccc; margin-bottom:18px; box-sizing:border-box; }
    input:focus { outline:none; border-color:#007aff; box-shadow:0 0 0 2px rgba(0,122,255,0.25); }
    .buttons { display:flex; justify-content:flex-end; gap:10px; }
    button { font-size:13px; padding:6px 14px; border-radius:6px; border:none; cursor:pointer; }
    #cancel { background:#f1f1f1; } #cancel:hover { background:#e4e4e4; }
    #ok { background:#007aff; color:white; } #ok:hover { background:#0062cc; }
    </style></head>
    <body>
    <div class="wrapper"><div class="dialog">
    <div class="message">${escapeHtml(message)}</div>
    <input id="input" value="${escapeHtml(defaultValue)}">
    <div class="buttons">
    <button id="cancel">Cancel</button>
    <button id="ok">OK</button>
    </div>
    </div></div>
    <script>
    const { ipcRenderer } = require('electron');
    const input = document.getElementById('input');
    const ok = document.getElementById('ok');
    const cancel = document.getElementById('cancel');
    ok.onclick = () => ipcRenderer.send('electron-prompt-done-sync', input.value);
    cancel.onclick = () => ipcRenderer.send('electron-prompt-done-sync', null);
    input.addEventListener('keydown', e => { if(e.key==='Enter') ok.click(); if(e.key==='Escape') cancel.click(); });
    input.focus(); input.select();
    </script>
    </body></html>`;

    // The page waits (synchronous message) until it gets an answer. Closing the prompt another way (Alt+F4, its parent
    // closing) answers null like Cancel; before, the page waited forever. Only this prompt's own window can answer it.
    let answered = false;
    const answer = (val) => {
      if (answered) return;
      answered = true;
      ipcMain.removeListener("electron-prompt-done-sync", onDone);
      result = val;
      try { event.returnValue = result; } catch { }
      try { promptWindow.destroy(); } catch { }
    };
    const promptContentsId = promptWindow.webContents.id;
    const onDone = (ev, val) => {
      if (ev.sender && ev.sender.id === promptContentsId) answer(val);
    };
    ipcMain.on("electron-prompt-done-sync", onDone);
    promptWindow.on("closed", () => answer(null));

    promptWindow.loadURL("data:text/html;charset=utf-8," + encodeURIComponent(html));
    promptWindow.once("ready-to-show", () => promptWindow.show());
  });
}
