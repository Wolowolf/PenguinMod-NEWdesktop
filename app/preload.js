const { contextBridge, ipcRenderer, webFrame } = require("electron");

// The address of the app's own pages, as in electron-main.js (this file cannot load others: it runs sandboxed).
const APP_HOST = "app.invalid";

// Starts the audio service while the page loads, so the editor's first AudioContext doesn't wait for it (370 ms).
navigator.mediaDevices?.enumerateDevices().catch(() => { });

function sendSync(channel, payload) {
  try {
    return ipcRenderer.sendSync(channel, payload);
  } catch (err) {
    console.error("[preload] sync ipc failed", channel, err);
    return null;
  }
}

contextBridge.exposeInMainWorld("__electronInternalBridge", {
  alert: msg => sendSync("electron-alert", String(msg ?? "")),
  confirm: msg => !!sendSync("electron-confirm", String(msg ?? "")),
  prompt: (msg, def) => sendSync("electron-prompt-sync", { message: msg, defaultValue: def }),
  notifyThemeChanged: () => { } // dummy stub to prevent page exceptions
});

// For the asset libraries: open a key sign-up page in the user's browser, and download a picture or
// sound from a site that doesn't let pages download it (see "pm-open-external" / "pm-fetch-bytes").
contextBridge.exposeInMainWorld("PMDesktop", {
  openExternal: url => ipcRenderer.invoke("pm-open-external", String(url)),
  fetchBytes: (url, range) => ipcRenderer.invoke("pm-fetch-bytes", String(url), range === undefined ? undefined : String(range)),
  // For the "Stage on second screen" addon: how many screens are connected, now and on every change.
  displayCount: () => ipcRenderer.invoke("pm-display-count"),
  onDisplayCount: callback => { ipcRenderer.on("pm-display-count", (_event, count) => callback(count)); },
  // Saving back to a project opened from Explorer (see "pm-opened-file" in electron-main.js):
  // openedFile(project address) gives its file name once, or null; a save: id = begin(), write(id, bytes)…, end(id, keep).
  openedFile: url => ipcRenderer.invoke("pm-opened-file", String(url)),
  openedFileBegin: () => ipcRenderer.invoke("pm-opened-file-begin"),
  openedFileWrite: (id, data) => ipcRenderer.invoke("pm-opened-file-write", id, data),
  openedFileEnd: (id, keep) => ipcRenderer.invoke("pm-opened-file-end", id, !!keep),
});

// For the Google Sign-in extension: log in through the user's own browser
// (see "pm-login-loopback" in electron-main.js; packaged desktop games have the same).
contextBridge.exposeInMainWorld("PMLogin", {
  loopback: url => ipcRenderer.invoke("pm-login-loopback", String(url)),
  cancel: () => ipcRenderer.invoke("pm-login-cancel"),
});

window.addEventListener("DOMContentLoaded", async () => {
  let checkStage = () => { };
  // The second-screen stage window (an empty page the addon fills) gets no window buttons or overlays.
  if (location.href === "about:blank") return;
  webFrame.executeJavaScript(`
  (() => {
    window.alert = (msg) => window.__electronInternalBridge.alert(msg);
    window.confirm = (msg) => window.__electronInternalBridge.confirm(msg);
    window.prompt = (msg, def) => window.__electronInternalBridge.prompt(msg, def);
  })();
  `);

  // bypass target blank redirect to open in standard tab
  const fixLink = a => {
    try {
      const url = new URL(a.href, window.location.href);
      const isEditor = url.host === APP_HOST || url.protocol === "editor:";
      if (isEditor && a.getAttribute("target") !== "_self") {
        a.setAttribute("target", "_self");
      }
    } catch { }
  };
  const enforceSelfTarget = (root = document) => {
    root.querySelectorAll("a[href]").forEach(fixLink);
  };

  // update progress overlay (shown while the in-app updater downloads and installs)
  const overlay = document.createElement("div");
  overlay.style.cssText =
    "display:none;position:fixed;inset:0;z-index:2147483647;background:rgba(0,0,0,0.75);" +
    "color:#fff;font:16px sans-serif;align-items:center;justify-content:center;flex-direction:column;gap:12px";
  const label = document.createElement("div");
  const bar = document.createElement("div");
  bar.style.cssText = "width:320px;height:10px;background:#444";
  const fill = document.createElement("div");
  fill.style.cssText = "height:100%;width:0;background:#4c97ff";
  bar.appendChild(fill);
  overlay.append(label, bar);
  document.body.appendChild(overlay);

  const PHASES = {
    download: "Downloading update…",
    compare: "Checking files…",
    write: "Preparing new files…",
    swap: "Installing…",
    library: "Unpacking the offline library…",
  };
  ipcRenderer.on("update-progress", (_event, msg) => {
    if (!msg || msg.phase === "done") {
      overlay.style.display = "none";
      return;
    }
    overlay.style.display = "flex";
    label.textContent = (PHASES[msg.phase] || "Updating…") + (msg.phase === "download" && msg.text ? "  " + msg.text.replace(/^Downloading… /, "") : "");
    fill.style.width = msg.percent >= 0 ? msg.percent + "%" : "100%";
  });

  // The app's pages have no title bar (electron-main.js: isAppPage): minimise, full screen and close are drawn here.
  // Editor: at the far right of its menu bar, which drags the window; hidden while the stage is full screen (it has its own buttons).
  // Addon settings: in its header, which drags the window. The packager and the credits: a thin bar of its own above the page.
  if (location.host === APP_HOST) {
    const page = location.pathname.startsWith("/addons") ? "addons" : /^\/(PenguinMod-Packager|credits)/.test(location.pathname) ? "bar" : "editor";
    const barStyle = document.createElement("style");
    barStyle.textContent =
      '[class*="menu-bar_menu-bar_"],[class*="settings_header_"],#pm-window-bar{-webkit-app-region:drag}' +
      ':is([class*="menu-bar_menu-bar_"],[class*="settings_header_"]) :is(button,a,input,select,textarea,label,[role=button],[class*="menu-bar_menu-bar-item"],[class*="menu-bar_menu-bar-menu"],[class*="button"],[class*="settings_search-container_"],[class*="settings_dirty-inner_"]){-webkit-app-region:no-drag}' +
      "#pm-window-controls{position:fixed;top:0;right:0;height:1.5rem;display:flex;z-index:2147483646;-webkit-app-region:no-drag}" +
      "#pm-window-controls.pm-in-header,#pm-window-bar>#pm-window-controls{position:absolute;height:100%}" +
      "#pm-window-controls.pm-hidden{display:none}" +
      "#pm-window-controls button{width:46px;height:100%;border:0;padding:0;background:transparent;color:var(--text-on-menu-bar,currentColor);font:16px sans-serif;cursor:pointer}" +
      "#pm-window-controls button:hover{background:color-mix(in srgb,var(--text-on-menu-bar,currentColor) 20%,transparent)}" +
      "#pm-window-controls button.pm-close:hover{background:#e81123;color:#fff}" +
      // The page scrolls below the bar, so neither the page nor its scroll bar slides under the buttons.
      "html.pm-has-bar{height:100%;overflow:hidden}" +
      "html.pm-has-bar body{position:fixed;inset:32px 0 0 0;overflow:auto;margin:0;padding:8px}" +
      "#pm-window-bar{position:fixed;top:0;left:0;right:0;height:32px;background:inherit;color:inherit;z-index:2147483646}";
    document.head.appendChild(barStyle);
    const controls = document.createElement("div");
    controls.id = "pm-window-controls";
    for (const [action, text, title, cls] of [["minimize", "\u2013", "Minimize", ""], ["fullscreen", "\u26F6", "Full screen", ""], ["close", "\u2715", "Exit", "pm-close"]]) {
      const b = document.createElement("button");
      b.textContent = text;
      b.title = title;
      if (cls) b.className = cls;
      b.addEventListener("click", () => ipcRenderer.send("pm-window-control", action));
      controls.appendChild(b);
    }
    if (page === "bar") {
      // Child of <html>, so "inherit" gives it the page's own background and text colour (they follow its theme).
      const bar = document.createElement("div");
      bar.id = "pm-window-bar";
      bar.appendChild(controls);
      document.documentElement.classList.add("pm-has-bar");
      document.documentElement.appendChild(bar);
    } else {
      document.body.appendChild(controls);
    }
    if (page === "addons") {
      // The settings page draws its header after this runs.
      const toHeader = () => {
        const header = document.querySelector('[class*="settings_header_"]');
        if (!header) return false;
        controls.classList.add("pm-in-header");
        header.appendChild(controls);
        return true;
      };
      if (!toHeader()) {
        const wait = new MutationObserver(() => { if (toHeader()) wait.disconnect(); });
        wait.observe(document.body, { childList: true, subtree: true });
      }
    }
    if (page === "editor") {
      // Watches only the stage wrapper's class (a page-wide check would run on every change in the code area).
      let wrapper = null;
      const classWatch = new MutationObserver(() => {
        controls.classList.toggle("pm-hidden", /full-screen/.test(wrapper.className));
      });
      const findWrapper = () => {
        if (wrapper && wrapper.isConnected) return;
        const found = document.querySelector('[class*="stage-wrapper_stage-wrapper_"]');
        if (!found) return;
        wrapper = found;
        classWatch.disconnect();
        classWatch.observe(wrapper, { attributes: true, attributeFilter: ["class"] });
        controls.classList.toggle("pm-hidden", /full-screen/.test(wrapper.className));
      };
      checkStage = findWrapper; // run by the page observer below
      findWrapper();
    }
  }

  enforceSelfTarget();
  // Only what changed: added elements, and links whose href or target changed. Scanning the whole page on
  // every change (any attribute anywhere) cost about 4 ms per code-area scroll step with 100,000 elements.
  new MutationObserver(mutations => {
    checkStage();
    for (const m of mutations) {
      if (m.type === "attributes") {
        if (m.target.matches("a[href]")) fixLink(m.target);
        continue;
      }
      for (const node of m.addedNodes) {
        if (node.nodeType !== 1) continue;
        if (node.matches("a[href]")) fixLink(node);
        if (node.firstElementChild) enforceSelfTarget(node);
      }
    }
  }).observe(document.body, {
    childList: true,
    subtree: true,
    attributes: true,
    attributeFilter: ["href", "target"],
  });
});
