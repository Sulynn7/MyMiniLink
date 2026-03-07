// Core state
const defaultState = {
  profile: {
    name: "Your Name",
    avatar: "user",
  },
  theme: {
    accentColor: "#8dc8c1",
    textColor: "#111111",
  },
  links: [
    {
      label: "GitHub",
      url: "https://github.com/",
    },
    {
      label: "Portfolio",
      url: "https://example.com/",
    },
  ],
};

let state = structuredClone
  ? structuredClone(defaultState)
  : JSON.parse(JSON.stringify(defaultState));

// Cached DOM references
const els = {};

function cacheElements() {
  els.profileAvatar = document.getElementById("profile-avatar");
  els.profileName = document.getElementById("profile-name");
  els.linksList = document.getElementById("links-list");

  els.openSettingsBtn = document.getElementById("open-settings-btn");
  els.settingsOverlay = document.getElementById("settings-overlay");
  els.closeSettingsBtn = document.getElementById("close-settings-btn");

  els.profileNameInput = document.getElementById("profile-name-input");

  els.avatarPickerTrigger = document.getElementById("avatar-picker-trigger");
  els.avatarPickerLabel = document.getElementById("avatar-picker-label");
  els.avatarOptions = document.getElementById("avatar-options");

  els.accentColorInput = document.getElementById("accent-color-input");
  els.textColorInput = document.getElementById("text-color-input");

  els.linksSettingsList = document.getElementById("links-settings-list");
  els.addLinkBtn = document.getElementById("add-link-btn");

  els.copyJsonBtn = document.getElementById("copy-json-btn");
  els.copyStatus = document.getElementById("copy-status");
}

// Data loading
async function loadConfig() {
  try {
    const response = await fetch("./data.json", { cache: "no-store" });
    if (!response.ok) {
      console.warn("Failed to load data.json, using defaults");
      return;
    }
    const json = await response.json();
    const profileFromJson = { ...(json.profile || {}) };
    if (!profileFromJson.avatar && profileFromJson.image) {
      profileFromJson.avatar = defaultState.profile.avatar;
    }

    const themeFromJson = { ...(json.theme || {}) };
    if (!themeFromJson.accentColor && (themeFromJson.buttonColor || themeFromJson.backgroundColor)) {
      themeFromJson.accentColor = themeFromJson.buttonColor || themeFromJson.backgroundColor;
    }

    state = {
      profile: { ...defaultState.profile, ...profileFromJson },
      theme: { ...defaultState.theme, ...themeFromJson },
      links:
        Array.isArray(json.links) && json.links.length > 0
          ? json.links
          : defaultState.links,
    };
  } catch (error) {
    console.warn("Error loading data.json, using defaults", error);
  }
}

// Render helpers
function hexToRgb(hex) {
  const m = hex.match(/^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i);
  return m ? `${parseInt(m[1], 16)}, ${parseInt(m[2], 16)}, ${parseInt(m[3], 16)}` : "141, 200, 193";
}

function applyTheme() {
  const root = document.documentElement;
  const accent = state.theme.accentColor || "#8dc8c1";
  root.style.setProperty("--accent-color", accent);
  root.style.setProperty("--accent-rgb", hexToRgb(accent));
  root.style.setProperty("--text-color", state.theme.textColor || "#111111");
}

function renderProfile() {
  els.profileName.textContent = state.profile.name || "Your Name";
  renderAvatar();
}

function renderAvatar() {
  if (!els.profileAvatar) return;
  els.profileAvatar.innerHTML = "";

  const iconName = state.profile.avatar || "user";
  const iconElement = document.createElement("i");
  iconElement.setAttribute("data-lucide", iconName);
  els.profileAvatar.appendChild(iconElement);

  if (window.lucide && typeof window.lucide.createIcons === "function") {
    window.lucide.createIcons();
  }
}

function renderLinksMain() {
  els.linksList.innerHTML = "";

  if (!state.links || state.links.length === 0) {
    return;
  }

  state.links.forEach((link) => {
    const anchor = document.createElement("a");
    anchor.className = "link-button";
    anchor.textContent = link.label || "Link";
    anchor.href = link.url || "#";
    if (link.url) {
      anchor.target = "_blank";
      anchor.rel = "noopener noreferrer";
    }
    els.linksList.appendChild(anchor);
  });
}

function renderLinksSettings() {
  els.linksSettingsList.innerHTML = "";

  if (!state.links) {
    state.links = [];
  }

  state.links.forEach((link, index) => {
    const wrapper = document.createElement("div");
    wrapper.className = "link-settings-item";

    const chip = document.createElement("div");
    chip.className = "chip-label";
    chip.textContent = `#${index + 1}`;
    wrapper.appendChild(chip);

    const row = document.createElement("div");
    row.className = "link-settings-row";

    // Name input
    const nameField = document.createElement("div");
    nameField.className = "field";
    const nameLabel = document.createElement("label");
    nameLabel.textContent = "Name";
    const nameInput = document.createElement("input");
    nameInput.type = "text";
    nameInput.className = "text-input";
    nameInput.placeholder = "Link label";
    nameInput.value = link.label || "";
    nameInput.addEventListener("input", (event) => {
      state.links[index].label = event.target.value;
      renderLinksMain();
    });
    nameField.appendChild(nameLabel);
    nameField.appendChild(nameInput);

    // URL input
    const urlField = document.createElement("div");
    urlField.className = "field";
    const urlLabel = document.createElement("label");
    urlLabel.textContent = "URL";
    const urlInput = document.createElement("input");
    urlInput.type = "url";
    urlInput.className = "text-input";
    urlInput.placeholder = "https://example.com";
    urlInput.value = link.url || "";
    urlInput.addEventListener("input", (event) => {
      state.links[index].url = event.target.value;
      renderLinksMain();
    });
    urlField.appendChild(urlLabel);
    urlField.appendChild(urlInput);

    row.appendChild(nameField);
    row.appendChild(urlField);
    wrapper.appendChild(row);

    const actions = document.createElement("div");
    actions.className = "link-settings-actions";

    const upButton = document.createElement("button");
    upButton.type = "button";
    upButton.className = "tertiary-button";
    upButton.textContent = "↑";
    upButton.addEventListener("click", () => moveLink(index, -1));

    const downButton = document.createElement("button");
    downButton.type = "button";
    downButton.className = "tertiary-button";
    downButton.textContent = "↓";
    downButton.addEventListener("click", () => moveLink(index, 1));

    const deleteButton = document.createElement("button");
    deleteButton.type = "button";
    deleteButton.className = "tertiary-button";
    deleteButton.textContent = "Delete";
    deleteButton.addEventListener("click", () => deleteLink(index));

    actions.appendChild(upButton);
    actions.appendChild(downButton);
    actions.appendChild(deleteButton);

    wrapper.appendChild(actions);
    els.linksSettingsList.appendChild(wrapper);
  });
}

function renderAll() {
  applyTheme();
  renderProfile();
  renderLinksMain();
  syncFormInputs();
  renderLinksSettings();
}

// Link operations
function moveLink(index, delta) {
  const newIndex = index + delta;
  if (newIndex < 0 || newIndex >= state.links.length) return;

  const updated = [...state.links];
  const [item] = updated.splice(index, 1);
  updated.splice(newIndex, 0, item);
  state.links = updated;

  renderLinksMain();
  renderLinksSettings();
}

function deleteLink(index) {
  state.links.splice(index, 1);
  renderLinksMain();
  renderLinksSettings();
}

function addNewLink() {
  if (!Array.isArray(state.links)) {
    state.links = [];
  }
  state.links.push({
    label: "New Link",
    url: "https://",
  });
  renderLinksMain();
  renderLinksSettings();
}

// Form bindings
function syncFormInputs() {
  els.profileNameInput.value = state.profile.name || "";

  els.accentColorInput.value = state.theme.accentColor || "#8dc8c1";
  els.textColorInput.value = state.theme.textColor || "#111111";
  updateAvatarPickerUI();
}

function bindFormEvents() {
  els.profileNameInput.addEventListener("input", (event) => {
    state.profile.name = event.target.value;
    renderProfile();
  });

  els.accentColorInput.addEventListener("input", (event) => {
    state.theme.accentColor = event.target.value;
    applyTheme();
  });

  els.textColorInput.addEventListener("input", (event) => {
    state.theme.textColor = event.target.value;
    applyTheme();
  });

  els.addLinkBtn.addEventListener("click", addNewLink);
  els.copyJsonBtn.addEventListener("click", handleCopyJson);

  if (els.avatarPickerTrigger) {
    els.avatarPickerTrigger.addEventListener("click", () => {
      if (!els.avatarOptions) return;
      const isHidden = els.avatarOptions.classList.contains("hidden");
      if (isHidden) {
        els.avatarOptions.classList.remove("hidden");
      } else {
        els.avatarOptions.classList.add("hidden");
      }
    });
  }

  if (els.avatarOptions) {
    els.avatarOptions.addEventListener("click", (event) => {
      const button = event.target.closest(".avatar-option");
      if (!button) return;
      const value = button.getAttribute("data-avatar");
      if (!value) return;
      setAvatar(value);
      els.avatarOptions.classList.add("hidden");
    });
  }
}

const avatarLabels = {
  user: "User",
  "user-2": "User bold",
  "user-circle": "User circle",
  "user-circle-2": "User circle 2",
  "user-round": "User round",
  "user-square": "User square",
  users: "Users",
  mars: "Male",
  venus: "Female",
};

function setAvatar(avatar) {
  state.profile.avatar = avatar;
  renderAvatar();
  updateAvatarPickerUI();
}

function updateAvatarPickerUI() {
  if (els.avatarPickerLabel) {
    const label = avatarLabels[state.profile.avatar] || "Select an icon";
    els.avatarPickerLabel.textContent = label;
  }

  if (!els.avatarOptions) return;
  const buttons = els.avatarOptions.querySelectorAll(".avatar-option");
  buttons.forEach((button) => {
    const value = button.getAttribute("data-avatar");
    if (value === state.profile.avatar) {
      button.classList.add("selected");
    } else {
      button.classList.remove("selected");
    }
  });
}

// Modal controls
function openSettings() {
  els.settingsOverlay.classList.remove("hidden");
  els.settingsOverlay.setAttribute("aria-hidden", "false");
}

function closeSettings() {
  els.settingsOverlay.classList.add("hidden");
  els.settingsOverlay.setAttribute("aria-hidden", "true");
}

function bindModalEvents() {
  els.openSettingsBtn.addEventListener("click", () => {
    openSettings();
  });

  els.closeSettingsBtn.addEventListener("click", () => {
    closeSettings();
  });

  els.settingsOverlay.addEventListener("click", (event) => {
    if (event.target === els.settingsOverlay) {
      closeSettings();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeSettings();
    }
  });
}

// Copy JSON
async function handleCopyJson() {
  const json = JSON.stringify(state, null, 2);
  const messageSuccess = "Configuration copied to clipboard.";
  const messageFallback =
    "Could not access clipboard. Please copy from the textarea.";

  if (navigator.clipboard && navigator.clipboard.writeText) {
    try {
      await navigator.clipboard.writeText(json);
      showCopyStatus(messageSuccess);
      return;
    } catch (error) {
      console.warn("Clipboard API failed, using fallback", error);
    }
  }

  fallbackCopy(json);
  showCopyStatus(messageFallback);
}

function fallbackCopy(text) {
  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.style.position = "fixed";
  textarea.style.top = "-1000px";
  textarea.style.left = "-1000px";
  document.body.appendChild(textarea);
  textarea.focus();
  textarea.select();
  try {
    document.execCommand("copy");
  } catch {
    // ignore
  }
  document.body.removeChild(textarea);
}

function showCopyStatus(message) {
  if (!els.copyStatus) return;
  els.copyStatus.textContent = message;
  setTimeout(() => {
    if (els.copyStatus.textContent === message) {
      els.copyStatus.textContent = "";
    }
  }, 3000);
}

// Initialization
async function init() {
  cacheElements();
  applyTheme();
  if (window.lucide && typeof window.lucide.createIcons === "function") {
    window.lucide.createIcons();
  }

  await loadConfig();
  bindFormEvents();
  bindModalEvents();
  renderAll();
}

document.addEventListener("DOMContentLoaded", init);

