// Add the final installer and giving URLs here when they are available.
const destinations = {
  windows: "https://github.com/felipe-silvestre-morais/worship-free-site/releases/download/v0.1.6/WorshipFree-Windows-setup.exe",
  macos: "https://github.com/felipe-silvestre-morais/worship-free-site/releases/download/v0.1.6/WorshipFree-macOS.dmg",
  donate: "",
};

for (const link of document.querySelectorAll("[data-destination]")) {
  const destination = destinations[link.dataset.destination];
  if (destination) {
    link.href = destination;
    link.removeAttribute("aria-describedby");
  }
}

// The latest version is read from the installer links, which the release workflow updates.
const version = destinations.windows.match(/\/download\/v(\d+\.\d+\.\d+)\//)?.[1];
if (version) {
  for (const label of document.querySelectorAll("[data-version]")) label.textContent = version;
  for (const notes of document.querySelectorAll("[data-release-notes]")) {
    notes.href = `https://github.com/felipe-silvestre-morais/worship-free-site/releases/tag/v${version}`;
  }
  document.getElementById("latest-version").hidden = false;
  document.querySelector(".hero-version").hidden = false;
}

const downloadStatus = document.getElementById("download-status");
downloadStatus.hidden = Boolean(destinations.windows && destinations.macos);
if (destinations.windows && !destinations.macos) downloadStatus.textContent = "The macOS installer link is coming soon.";
if (destinations.macos && !destinations.windows) downloadStatus.textContent = "The Windows installer link is coming soon.";
document.getElementById("giving-status").hidden = Boolean(destinations.donate);
