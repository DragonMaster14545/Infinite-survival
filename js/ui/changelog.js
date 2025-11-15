export const version = "0.1.0";
const changelogHTML = `
<h1>Changelog</h1>
<h2>Version 0.1.1: ? (-)</h2>
<ul>
    <li>Added the changelog</li>
</ul>

<h2>Version 0.1.0: Initial release (2025-11-15)</h2>
Includes all basic features for the bullet heaven game, including but not limited to:
<ul>
    <li>Spells</li>
    <li>Artifacts</li>
    <li>Pickups</li>
    <li>Enemies</li>
    <li>Basic completion goal and meta upgrades</li>
</ul>
`;

export function renderChangelog() {
    const modal = document.createElement("div");
    modal.className = "modal";
    document.body.appendChild(modal);
    modal.onclick = () => {
        document.body.removeChild(modal);
    };

    const modalContent = document.createElement("div");
    modalContent.className = "modal-content";
    modal.appendChild(modalContent);

    modalContent.innerHTML = changelogHTML;
}
