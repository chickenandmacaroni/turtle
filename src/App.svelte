<script>
  import Chemical from "chemicaljs/Chemical";
  import { Tabs, TabBar, Tab, TabFavicon, TabTitle, TabFrame, NewTab, AddressBar } from "chemicaljs/tabs";
  import searchEngines from "chemicaljs/searchEngines";
  import Effects from "./Effects.svelte";
  import { themes, themeForMonth, monthsFor, applyTheme } from "./themes.js";

  let chemical = $state();
  let ready = $state(false);
  let tabs = $state();

  const engineNames = {
    google: "Google",
    duckduckgo: "DuckDuckGo",
    bing: "Bing",
    brave: "Brave",
    yahoo: "Yahoo",
  };

  let engine = $state(load("turtle:engine", "duckduckgo"));
  if (!searchEngines[engine]) engine = "duckduckgo";
  // libcurl is the default: Epoxy's HTTP/2 client refuses responses with more
  // than 16 KB of headers, and YouTube sends more than that (white page). The
  // key changed from "turtle:transport" so everyone who had Epoxy saved moves over.
  let transport = $state(load("turtle:connection", "libcurl"));
  if (transport !== "libcurl" && transport !== "epoxy") transport = "libcurl";

  // Themes: "auto" follows the month, or pick one by hand in settings.
  let themeChoice = $state(load("turtle:theme", "auto"));
  if (themeChoice !== "auto" && !themes[themeChoice]) themeChoice = "auto";
  let effectsOn = $state(load("turtle:effects", "on") === "on");
  const monthTheme = themeForMonth();
  let themeId = $derived(themeChoice === "auto" ? monthTheme : themeChoice);
  let theme = $derived(themes[themeId]);
  applyTheme(themeChoice === "auto" ? monthTheme : themeChoice); // before first paint, no color flash
  $effect(() => applyTheme(themeId));

  let homeQuery = $state("");
  let settingsOpen = $state(false);

  // Tabs you've sent somewhere that haven't reported a URL yet. Without this the
  // home page would sit on top of a slow (or failing) page load.
  let pending = $state({});

  let activeTab = $derived(tabs?.getActiveTab());
  let onHome = $derived(!activeTab?.url && !pending[activeTab?.id]);
  let tabCount = $derived(tabs?.getTabs().length ?? 1);

  // about:blank cloak
  const inCloak = (() => {
    try {
      return window.self !== window.top;
    } catch {
      return true; // cross-origin parent means we're definitely framed
    }
  })();
  let autoCloak = $state(load("turtle:autoCloak", "off") === "on");
  let cloakRedirect = $state(load("turtle:cloakRedirect", "https://classroom.google.com"));
  let cloakTitle = $state(load("turtle:cloakTitle", "Home"));
  let cloakIcon = $state(load("turtle:cloakIcon", "https://ssl.gstatic.com/classroom/favicon.png"));
  let cloakError = $state("");

  const cloakPresets = [
    { name: "Google Classroom", title: "Home", icon: "https://ssl.gstatic.com/classroom/favicon.png", redirect: "https://classroom.google.com" },
    { name: "Google Docs", title: "Google Docs", icon: "https://ssl.gstatic.com/docs/documents/images/kix-favicon-2023q4.ico", redirect: "https://docs.google.com" },
    { name: "Google Drive", title: "My Drive - Google Drive", icon: "https://ssl.gstatic.com/images/branding/product/1x/drive_2020q4_32dp.png", redirect: "https://drive.google.com" },
    { name: "Canvas", title: "Dashboard", icon: "https://du11hjcvx0uqb.cloudfront.net/dist/images/favicon-e10d657a73.ico", redirect: "https://canvas.instructure.com" },
    { name: "Blank", title: "about:blank", icon: "", redirect: "" },
  ];

  function applyPreset(preset) {
    cloakTitle = preset.title;
    cloakIcon = preset.icon;
    cloakRedirect = preset.redirect;
  }

  const quickLinks = [
    { name: "Google", url: "https://www.google.com", emoji: "🔎" },
    { name: "YouTube", url: "https://www.youtube.com", emoji: "📺" },
    { name: "Wikipedia", url: "https://www.wikipedia.org", emoji: "📚" },
    { name: "Reddit", url: "https://www.reddit.com", emoji: "👽" },
    { name: "GitHub", url: "https://github.com", emoji: "🐙" },
    { name: "Discord", url: "https://discord.com/app", emoji: "💬" },
  ];

  function load(key, fallback) {
    try {
      return localStorage.getItem(key) || fallback;
    } catch {
      return fallback;
    }
  }

  $effect(() => {
    try {
      localStorage.setItem("turtle:engine", engine);
      localStorage.setItem("turtle:connection", transport);
      localStorage.setItem("turtle:theme", themeChoice);
      localStorage.setItem("turtle:effects", effectsOn ? "on" : "off");
      localStorage.setItem("turtle:autoCloak", autoCloak ? "on" : "off");
      localStorage.setItem("turtle:cloakRedirect", cloakRedirect);
      localStorage.setItem("turtle:cloakTitle", cloakTitle);
      localStorage.setItem("turtle:cloakIcon", cloakIcon);
    } catch {}
  });

  $effect(() => {
    const t = activeTab?.title;
    document.title = activeTab?.url && t && t !== "New Tab" ? `${t} · Turtle` : "Turtle";
  });

  // Clear the home search box whenever you switch tabs.
  $effect(() => {
    activeTab?.id;
    homeQuery = "";
  });

  function go(query) {
    const q = String(query ?? "").trim();
    if (!q || !ready || !tabs) return;
    const id = tabs.getActiveTab()?.id;
    if (id) pending[id] = true;
    tabs.go(q);
  }

  function goHome(id = tabs?.getActiveTab()?.id) {
    if (!tabs || !id) return;
    delete pending[id];
    tabs.reset(id);
  }

  // Chemical refuses to close the last tab, so closing it sends you home instead.
  function closeTab(id) {
    if (!tabs || !id) return;
    if (tabs.getTabs().length <= 1) return goHome(id);
    delete pending[id];
    tabs.close(id);
  }

  function handleShortcuts(e) {
    if (e.key === "Escape" && settingsOpen) {
      settingsOpen = false;
      return;
    }
    if (!e.altKey || e.ctrlKey || e.metaKey || !tabs) return;
    const key = e.key.toLowerCase();
    if (key === "t") tabs.newTab();
    else if (key === "w") closeTab(tabs.getActiveTab()?.id);
    else if (key === "d") tabs.duplicate();
    else return;
    e.preventDefault();
  }

  // Opens an about:blank tab that holds Turtle in a full-screen iframe, so the
  // address bar and history only ever show "about:blank". The original tab is
  // then sent to a harmless-looking decoy site.
  function cloak() {
    cloakError = "";
    const win = window.open("about:blank", "_blank");
    if (!win) {
      cloakError = "Popup blocked. Allow popups for this site, then try again.";
      settingsOpen = true; // the error lives in the settings panel now
      return false;
    }

    const doc = win.document;
    doc.title = cloakTitle;

    if (cloakIcon) {
      const icon = doc.createElement("link");
      icon.rel = "icon";
      icon.href = cloakIcon;
      doc.head.appendChild(icon);
    }

    const style = doc.createElement("style");
    style.textContent = "html,body{margin:0;height:100%;overflow:hidden;background:#0d1f17}iframe{border:0;width:100%;height:100%;display:block}";
    doc.head.appendChild(style);

    const iframe = doc.createElement("iframe");
    iframe.src = location.origin + "/";
    iframe.allow = "fullscreen; clipboard-read; clipboard-write; autoplay";
    iframe.setAttribute("allowfullscreen", "");
    doc.body.appendChild(iframe);

    if (cloakRedirect.trim()) location.replace(cloakRedirect.trim());
    return true;
  }

  // Browsers block window.open() without a click, so auto-cloak fires on the
  // first click/keypress anywhere on the page. Only armed on page load, so
  // flipping the setting doesn't yank you away mid-click.
  if (autoCloak && !inCloak) {
    const trigger = () => {
      window.removeEventListener("pointerdown", trigger);
      window.removeEventListener("keydown", trigger);
      cloak();
    };
    window.addEventListener("pointerdown", trigger);
    window.addEventListener("keydown", trigger);
  }
</script>

<svelte:window onkeydown={handleShortcuts} />

<Chemical bind:this={chemical} bind:ready {transport} />

<Tabs
  bind:this={tabs}
  {chemical}
  {ready}
  searchEngine={searchEngines[engine]}
  persist="turtle:tabs"
  onchange={(url, tab) => { if (url && tab?.id) delete pending[tab.id]; }}
>
  <div class="shell">
    <div class="tabstrip">
      <TabBar class="tabbar">
        <Tab class="tab">
          {#snippet children(tab)}
            <TabFavicon class="tab-icon">🐢</TabFavicon>
            <TabTitle class="tab-title" />
            <button
              type="button"
              class="tab-close"
              data-tab-close=""
              title="Close tab (Alt+W)"
              aria-label="Close tab"
              onclick={(e) => {
                e.stopPropagation();
                closeTab(tab.id);
              }}>×</button>
          {/snippet}
        </Tab>
        <NewTab class="new-tab" title="New tab (Alt+T)">+</NewTab>
      </TabBar>
    </div>

    <header class="bar">
      <button class="icon" title="Back" onclick={() => tabs?.back()} disabled={!tabs?.canBack()}>←</button>
      <button class="icon" title="Forward" onclick={() => tabs?.forward()} disabled={!tabs?.canForward()}>→</button>
      <button class="icon" title="Reload" onclick={() => tabs?.reload()} disabled={!activeTab?.url}>⟳</button>
      <button class="icon" title="Home" onclick={() => goHome()}>🏠</button>
      <div class="address">
        {#if activeTab?.favicon}<img src={activeTab.favicon} alt="" />{/if}
        <AddressBar placeholder={`Search ${engineNames[engine]} or type a URL`} />
      </div>
      <button class="icon" title="Duplicate tab (Alt+D)" onclick={() => tabs?.duplicate()} disabled={!activeTab?.url}>⧉</button>
      <button class="icon" title="Fullscreen" onclick={() => tabs?.fullscreen()} disabled={!activeTab?.url}>⛶</button>
      <button class="icon" title="Settings" onclick={() => (settingsOpen = true)}>⚙</button>
    </header>

    <div class="content">
      <TabFrame class="view" />

      {#if onHome}
        <main class="home">
          <Effects effect={effectsOn ? theme.effect : null} />
          <div class="logo" aria-hidden="true">
            🐢{#if theme.badge}<span class="badge">{theme.badge}</span>{/if}
          </div>
          <h1>Turtle</h1>
          <p class="tag">{theme.tagline}</p>

          <form class="search" onsubmit={(e) => { e.preventDefault(); go(homeQuery); }}>
            <input
              bind:value={homeQuery}
              placeholder={ready ? `Search ${engineNames[engine]} or enter a URL` : "Waking the turtle up…"}
              disabled={!ready}
              autocomplete="off"
              spellcheck="false"
            />
            <button type="submit" disabled={!ready}>Go</button>
          </form>

          <div class="links">
            {#each quickLinks as link}
              <button class="link" onclick={() => go(link.url)} disabled={!ready}>
                <span>{link.emoji}</span>{link.name}
              </button>
            {/each}
          </div>

          <button class="settings-toggle" onclick={() => (settingsOpen = true)}>
            ⚙ settings
          </button>

          <footer>
            <span class="dot" class:on={ready}></span>
            {ready ? "proxy ready" : "starting proxy…"} · {tabCount} tab{tabCount === 1 ? "" : "s"} · Alt+T new · Alt+W close · Alt+D duplicate
          </footer>
        </main>
      {/if}
    </div>
  </div>
</Tabs>

{#if settingsOpen}
  <div
    class="modal-backdrop"
    role="presentation"
    onclick={(e) => { if (e.target === e.currentTarget) settingsOpen = false; }}
  >
    <div class="modal" role="dialog" aria-modal="true" aria-labelledby="settings-title">
      <header class="modal-head">
        <h2 id="settings-title">⚙ Settings</h2>
        <button class="icon" title="Close settings" aria-label="Close settings" onclick={() => (settingsOpen = false)}>×</button>
      </header>

      <section>
        <h3>🔎 Search engine</h3>
        <p class="hint">Used when you type something that isn't a URL.</p>
        <div class="engine-grid" role="radiogroup" aria-label="Search engine">
          {#each Object.keys(searchEngines) as name}
            <label class="engine-option" class:on={engine === name}>
              <input type="radio" name="engine" value={name} bind:group={engine} />
              <span class="engine-name">{engineNames[name] ?? name}</span>
              <span class="engine-url">{new URL(searchEngines[name].replace("%s", "")).hostname}</span>
            </label>
          {/each}
        </div>
      </section>

      <section>
        <h3>🎨 Theme</h3>
        <p class="hint">Auto switches every month. Right now that's <strong>{themes[monthTheme].name}</strong>.</p>
        <div class="theme-grid" role="radiogroup" aria-label="Theme">
          <label class="theme-option" class:on={themeChoice === "auto"}>
            <input type="radio" name="theme" value="auto" bind:group={themeChoice} />
            <span class="swatch auto" aria-hidden="true">📅</span>
            <span class="theme-name">Auto</span>
            <span class="theme-months">by month</span>
          </label>
          {#each Object.entries(themes) as [id, t]}
            <label class="theme-option" class:on={themeChoice === id}>
              <input type="radio" name="theme" value={id} bind:group={themeChoice} />
              <span
                class="swatch"
                aria-hidden="true"
                style:background="linear-gradient(135deg, {t.colors.accent} 0 50%, {t.colors.shell} 50% 100%)"
                style:border-color={t.colors.line}
              >{t.badge || "🐢"}</span>
              <span class="theme-name">{t.name}</span>
              <span class="theme-months">{monthsFor(id)}</span>
            </label>
          {/each}
        </div>
        <label class="check">
          <input type="checkbox" bind:checked={effectsOn} />
          Seasonal effects on the home page (snow, leaves, fireworks…)
        </label>
      </section>

      <section>
        <h3>🥷 about:blank cloak</h3>
        <p class="hint">Opens Turtle inside an about:blank tab so the real URL never shows up in the address bar or history.</p>

        {#if inCloak}
          <p class="cloak-status">You're cloaked right now.</p>
        {:else}
          <button class="primary" onclick={cloak}>Cloak now</button>
        {/if}
        {#if cloakError}<p class="cloak-error" role="alert">{cloakError}</p>{/if}

        <label class="check">
          <input type="checkbox" bind:checked={autoCloak} />
          Auto-cloak on first click when Turtle opens
        </label>

        <div class="presets">
          <span>Disguise as</span>
          {#each cloakPresets as preset}
            <button
              type="button"
              class:on={cloakTitle === preset.title && cloakIcon === preset.icon}
              onclick={() => applyPreset(preset)}
            >{preset.name}</button>
          {/each}
        </div>

        <label class="field">
          Tab title
          <input bind:value={cloakTitle} placeholder="Home" />
        </label>
        <label class="field">
          Tab icon URL
          <input bind:value={cloakIcon} placeholder="https://…/favicon.ico" />
        </label>
        <label class="field">
          Send the original tab to
          <input bind:value={cloakRedirect} placeholder="Leave empty to keep the original tab" />
        </label>
      </section>

      <section>
        <h3>🔌 Connection</h3>
        <label class="field">
          Transport
          <select bind:value={transport}>
            <option value="libcurl">libcurl (default, works with YouTube)</option>
            <option value="epoxy">Epoxy (can't load YouTube)</option>
          </select>
        </label>
        <p class="hint">If a site shows a white page, try switching this.</p>
      </section>
    </div>
  </div>
{/if}
