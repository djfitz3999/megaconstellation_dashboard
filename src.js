/* To debug in Chrome, hit F12 or Ctrl+Shift+J to see the console output in browser */

let constellationCounts = null;
let earthRadius = 120;
let satSize     = 2;
let configs = [
    {
        name: "Starlink",
        leg_name: "SpaceX Starlink",
        color: 0x4da6ff,
        shells: [
            {
                name: "Starlink_G1_Group1",
                planes: 72,
                altitudeKm: 550,
                inclinationDeg: 53,
                percent: 8,
                visualRadius: 125
            },
            {
                name: "Starlink_G1_Group2",
                planes: 36,
                altitudeKm: 572,
                inclinationDeg: 70,
                percent: 7,
                visualRadius: 127
            },
            {
                name: "Starlink_G1_Group3",
                planes: 6,
                altitudeKm: 560,
                inclinationDeg: 97.6,
                percent: 5,
                visualRadius: 126
            },
            {
                name: "Starlink_G1_Group4",
                planes: 72,
                altitudeKm: 547,
                inclinationDeg: 53,
                percent: 15,
                visualRadius: 124
            },
            {
                name: "Starlink_G2A_Group6",
                planes: 56,
                altitudeKm: 483,
                inclinationDeg: 43,
                percent: 35,
                visualRadius: 121
            },
            {
                name: "Starlink_G2A_Group7",
                planes: 72,
                altitudeKm: 475,
                inclinationDeg: 53,
                percent: 30,
                visualRadius: 120
            }
        ]
    },
    {
        name: "AmazonLeo",
        leg_name: "Amazon Leo",
        color: 0xffb347,
        shells: [
            {
                name: "Kuiper_KP1-C",
                percent: 100,
                altitudeKm: 629.5,
                inclinationDeg: 51.9,
                planes: 24,
                visualRadius: 126
            }
        ]
    },
    {
        name: "Guowang",
        leg_name: "Guowang (国网)",
        color: 0xff000d,
        shells: [
            {
                name: "Guowang_Shell1",
                percent: 30,
                altitudeKm: 1168,
                inclinationDeg: 86.5,
                planes: 16,
                visualRadius: 145
            },
            {
                name: "Guowang_Shell2",
                percent: 70,
                altitudeKm: 1149,
                inclinationDeg: 50,
                planes: 16,
                visualRadius: 145
            }
        ]
    },
    {
        name: "Qianfan",
        leg_name: "Qianfan (千帆)",
        color: 0xff00ff,
        shells: [
            {
                name: "Qianfan_Q1",
                percent: 100,
                altitudeKm: 1069,
                inclinationDeg: 89,
                planes: 16,
                visualRadius: 140
            }
        ]
    },
    {
        name: "OneWeb",
        leg_name: "Eutelsat OneWeb",
        color: 0x5cff9d,
        shells: [
            {
                name: "OneWeb",
                percent: 100,
                altitudeKm: 1200,
                inclinationDeg: 87.9,
                planes: 24,
                visualRadius: 147
            }
        ]
    },
        {
        name: "Starshield",
        leg_name: "SpaceX Starshield",
        color: 0xb38cff,
        shells: [
            {
                name: "Starshield_Nominal",
                percent: 100,
                altitudeKm: 578,
                inclinationDeg: 70,
                planes: 16,
                visualRadius: 128
            }
        ]
    },
    {
        name: "PWSA",
        leg_name: "PWSA (USA)",
        color: 0x00d4c7,
        shells: [
            {
                name: "PWSA_Checkmate_and_Wildfire",
                percent: 95,
                altitudeKm: 948,
                inclinationDeg: 81,
                planes: 4,
                visualRadius: 135
            },            
            {
                name: "PWSA_Shell4",
                percent: 5,
                altitudeKm: 998,
                inclinationDeg: 40,
                planes: 1,
                visualRadius: 137
            }
        ]
    },
    {
        name: "Jilin",
        leg_name: "Jilin-1 (吉林一号)",
        color: 0xffd700,
        shells: [
            {
                name: "Jilin_Shell1",
                percent: 100,
                altitudeKm: 540,
                inclinationDeg: 97.5,
                planes: 5,
                visualRadius: 123
            }
        ]
    },
    {
        name: "Spire",
        leg_name: "Spire Global",
        color: 0x9b7653,
        shells: [
            {
                name: "Spire_Shell2",
                percent: 97,
                altitudeKm: 500,
                inclinationDeg: 97.5,
                planes: 6,
                visualRadius: 122
            },
            {
                name: "Spire_Shell3",
                percent: 3,
                altitudeKm: 500,
                inclinationDeg: 83,
                planes: 1,
                visualRadius: 122
            }
        ]
    },
    {
        name: "Planet",
        leg_name: "Planet Labs",
        color: 0x9acd32,
        shells: [
            {
                name: "Planet_SuperDove",
                percent: 100,
                altitudeKm: 500,
                inclinationDeg: 97.4,
                planes: 16,
                visualRadius: 122
            }
        ]
    },
    {
        name: "Iridium",
        leg_name: "Iridium",
        color: 0x4b70d8,
        shells: [
            {
                name: "Iridium",
                percent: 100,
                altitudeKm: 777.5,
                inclinationDeg: 86.4,
                planes: 6,
                visualRadius: 132,
                raanOffset: 0
            }
        ]
    },
    {
        name: "Globalstar",
        leg_name: "Globalstar",
        color: 0xff7f50,
        shells: [
            {
                name: "Globalstar",
                percent: 100,
                altitudeKm: 1414,
                inclinationDeg: 52,
                planes: 8,
                visualRadius: 152
            }
        ]
    },
    {
        name: "Orbcomm",
        leg_name: "ORBCOMM",
        color: 0xff5c5c,
        // ORBCOMM information taken from https://www.mdpi.com/2673-4591/88/1/39 Table 1
        // Cross-referenced against Space-Track.org SATCAT
        shells: [
            {
                name: "ORBCOMM_OG1_A",
                percent: 14, // 8/58 
                altitudeKm: 735,
                inclinationDeg: 45,
                planes: 1,
                visualRadius: 129,
                raanOffset: 0
            },
            {
                name: "ORBCOMM_OG1_B",
                percent: 14, // 8/58 
                altitudeKm: 760,
                inclinationDeg: 45,
                planes: 1,
                visualRadius: 130,
                raanOffset: 90
            },
            {
                name: "ORBCOMM_OG1_C",
                percent: 14, // 8/58 
                altitudeKm: 760,
                inclinationDeg: 45,
                planes: 1,
                visualRadius: 130,
                raanOffset: 180
            },
            {
                name: "ORBCOMM_OG1_D",
                percent: 12, // 7/58 
                altitudeKm: 760,
                inclinationDeg: 45,
                planes: 1,
                visualRadius: 130,
                raanOffset: 270
            },
            {
                name: "ORBCOMM_OG1_F",
                percent: 3, // 2/58 
                altitudeKm: 575,
                inclinationDeg: 70,
                planes: 1,
                visualRadius: 127
            },
            {
                name: "ORBCOMM_OG1_QL",
                percent: 10, // 6/58
                altitudeKm: 620,
                inclinationDeg: 48,
                planes: 1,
                visualRadius: 125.5,
                raanOffset: 60
            },
            {
                name: "ORBCOMM_OG2_K",
                percent: 10, // 6/58
                altitudeKm: 700,
                inclinationDeg: 47,
                planes: 1,
                visualRadius: 127,
                raanOffset: 60
            },
            {
                name: "ORBCOMM_OG2_L",
                percent: 23, // 13/58
                altitudeKm: 700,
                inclinationDeg: 47,
                planes: 3,
                visualRadius: 127,
                raanOffset: 120
            }
        ]
    },
    {
        name: "Strela1M",
        leg_name: "Strela-1M (Стрела-1М)",
        color: 0xd16ba5,
        shells: [
            {
                name: "Strela1M",
                percent: 100,
                altitudeKm: 1400,
                inclinationDeg: 74,
                planes: 18,
                visualRadius: 151.5
            }
        ]
    },
    {
        name: "Strela3",
        leg_name: "Strela-3/3M (Стрела-3/3M)",
        color: 0x9d00ff,
        shells: [
            {
                name: "Strela3",
                percent: 100,
                altitudeKm: 1400,
                inclinationDeg: 82.6,
                planes: 18,
                visualRadius: 151.5
            }
        ]
    }
];

// =============================
// Info Button
// =============================
function initializeConstellationInfo() {

    // Create one reusable dialog
    const dialog = document.createElement("dialog");
    dialog.id = "constellation-info-dialog";

    dialog.innerHTML = `
        <div class="info-dialog-header">
            <h3 id="constellation-info-title"></h3>
            <button type="button"
                    class="info-dialog-close"
                    aria-label="Close constellation information">
                ×
            </button>
        </div>
        <p id="constellation-info-description"></p>
    `;

    document.body.appendChild(dialog);

    const title = dialog.querySelector(
        "#constellation-info-title"
    );

    const description = dialog.querySelector(
        "#constellation-info-description"
    );

    dialog.querySelector(".info-dialog-close")
        .addEventListener("click", () => dialog.close());

    // Add an info button to each constellation heading
    document.querySelectorAll(".constellation").forEach(
        constellation => {

            const heading = constellation.querySelector("h2");
            if (!heading) return;

            const key = Object.keys(constellationInfo).find(
                name => constellation.classList.contains(name)
            );

            if (!key) return;

            const button = document.createElement("button");

            button.type = "button";
            button.className = "constellation-info-btn";
            button.textContent = "i";

            button.setAttribute(
                "aria-label",
                `About ${heading.textContent.trim()}`
            );

            button.addEventListener("click", () => {

                title.textContent = Array.from(heading.childNodes)
                    .filter(node => node !== button)
                    .map(node => node.textContent)
                    .join("")
                    .trim();
                description.textContent = constellationInfo[key];

                dialog.showModal();
            });

            heading.appendChild(button);
        }
    );
}

// =============================
// Visualization Controls
// =============================

// Track visibility of every configured orbital shell
const orbitVisibility = {};

configs.forEach(config => {
    orbitVisibility[config.name] = {};

    (config.shells || []).forEach(shell => {
        orbitVisibility[config.name][shell.name] = true;
    });
});

function renderOrbitControls() {
    const container = document.getElementById("orbit-controls-content");
    if (!container) return;

    let html = `
        <div class="sim-speed-control">
            <label for="sim-speed">Simulation Speed:</label>

            <select id="sim-speed">
                <option value="1">1× (real time)</option>
                <option value="48">48× (30-min day)</option>
                <option value="96">96× (15-min day)</option>
                <option value="144" selected>144× (10-min day)</option>
                <option value="720">720× (2-min day)</option>
            </select>
        </div>

        <div class="orbit-control-actions">
            <button type="button" data-orbit-action="show">SELECT ALL</button>
            <button type="button" data-orbit-action="hide">DESELECT ALL</button>
            <button type="button" data-orbit-action="expand">EXPAND ALL</button>
            <button type="button" data-orbit-action="collapse">COLLAPSE ALL</button>
        </div>
    `;

    configs.forEach(config => {
        const shells = config.shells || [];
        const shellCount = shells.length;

        if (shellCount === 0) return;

        const colorHex =
            `#${config.color.toString(16).padStart(6, "0")}`;

        const allEnabled = shells.every(shell =>
            orbitVisibility[config.name]?.[shell.name] !== false
        );

        html += `
            <div class="constellation-control">
                <div class="constellation-heading">

                    <button type="button"
                        class="constellation-color-picker"
                        data-constellation-color="${config.name}"
                        style="--swatch-color: ${colorHex}"
                        title="Change ${config.leg_name} color"
                        aria-label="Change ${config.leg_name} color">
                    </button>

                    <details class="constellation-details">
                        <summary>
                            <span class="constellation-name">
                                <span>${config.leg_name}</span>
                                <span class="shell-count">(${shellCount})</span>
                            </span>
                        </summary>
        `;

        if (shellCount === 1) {
            const shell = shells[0];

            html += `
                <div class="orbital-specs">
                    ${shell.altitudeKm} km ·
                    ${shell.inclinationDeg}° ·
                    ${shell.planes} ${shell.planes === 1 ? "plane" : "planes"}
                </div>
            `;
        } else {
            html += `<div class="shell-controls">`;

            shells.forEach(shell => {
                const shellVisible =
                    orbitVisibility[config.name]?.[shell.name] !== false;

                const shellColor = shell.color ?? config.color;
                const shellColorHex =
                    `#${shellColor.toString(16).padStart(6, "0")}`;

                html += `
                    <div class="shell-heading">
                        <button type="button"
                            class="constellation-color-picker shell-color-picker"
                            data-shell-constellation="${config.name}"
                            data-shell-color="${shell.name}"
                            style="--swatch-color: ${shellColorHex}"
                            title="Change ${shell.name} color"
                            aria-label="Change ${shell.name} color"
                            aria-expanded="false">
                        </button>

                        <details class="shell-details" open>
                            <summary>
                                <span class="shell-name">${shell.name}</span>
                            </summary>

                            <div class="orbital-specs">
                                ${shell.altitudeKm} km ·
                                ${shell.inclinationDeg}° ·
                                ${shell.planes} ${shell.planes === 1 ? "plane" : "planes"}
                            </div>
                        </details>

                        <input
                            type="checkbox"
                            class="shell-toggle"
                            data-shell-constellation="${config.name}"
                            data-shell-name="${shell.name}"
                            aria-label="Toggle ${shell.name}"
                            ${shellVisible ? "checked" : ""}
                        >
                    </div>
                `;
            });

            html += `</div>`;
        }

        // Color picker and parent checkbox are OUTSIDE <summary>.
        html += `
                    </details>

                    <input
                        type="checkbox"
                        class="constellation-toggle"
                        data-constellation-toggle="${config.name}"
                        aria-label="Toggle ${config.leg_name}"
                        ${allEnabled ? "checked" : ""}
                    >

                </div>
            </div>
        `;
    });

    container.innerHTML = html;

    const speedSelect = container.querySelector("#sim-speed");

    if (speedSelect) {
        speedSelect.value = String(SIM_SPEED);

        speedSelect.addEventListener("change", event => {
            SIM_SPEED = Number(event.target.value);
        });
    }

    function syncCheckboxes() {
        configs.forEach(config => {
            const shells = config.shells || [];
            if (shells.length === 0) return;

            const enabledCount = shells.filter(shell =>
                orbitVisibility[config.name]?.[shell.name] !== false
            ).length;

            const parent = [
                ...container.querySelectorAll("[data-constellation-toggle]")
            ].find(checkbox =>
                checkbox.dataset.constellationToggle === config.name
            );

            if (parent) {
                parent.checked = enabledCount === shells.length;
                parent.indeterminate =
                    enabledCount > 0 && enabledCount < shells.length;
            }

            container.querySelectorAll("[data-shell-constellation]")
                .forEach(checkbox => {
                    if (
                        checkbox.dataset.shellConstellation === config.name
                    ) {
                        checkbox.checked =
                            orbitVisibility[config.name]?.[
                                checkbox.dataset.shellName
                            ] !== false;
                    }
                });
        });
    }

    container.onchange = event => {
        const checkbox = event.target;

        if (checkbox.matches("[data-constellation-toggle]")) {
            const name = checkbox.dataset.constellationToggle;
            const config = configs.find(c => c.name === name);

            if (!config) return;

            config.shells.forEach(shell => {
                setShellVisibility(name, shell.name, checkbox.checked);
            });

            syncCheckboxes();
        } else if (checkbox.matches("[data-shell-constellation]")) {
            setShellVisibility(
                checkbox.dataset.shellConstellation,
                checkbox.dataset.shellName,
                checkbox.checked
            );

            syncCheckboxes();
        }
    };

    container.onclick = event => {
        const button = event.target.closest("[data-orbit-action]");
        if (!button) return;

        const action = button.dataset.orbitAction;

        // Expand or collapse all constellation and shell dropdowns
        if (action === "expand" || action === "collapse") {
            const expand = action === "expand";

            container.querySelectorAll(
                "details.constellation-details, details.shell-details"
            ).forEach(details => {
                details.open = expand;
            });

            return;
        }

        // Existing satellite visibility controls
        if (action === "show" || action === "hide") {
            const visible = action === "show";

            configs.forEach(config => {
                (config.shells || []).forEach(shell => {
                    setShellVisibility(
                        config.name,
                        shell.name,
                        visible
                    );
                });
            });

            syncCheckboxes();
        }
    };

    syncCheckboxes();
}

function initializeVisualizationInfo() {

    const button = document.getElementById(
        "visualization-info-btn"
    );

    const dialog = document.getElementById(
        "constellation-info-dialog"
    );

    const title = document.getElementById(
        "constellation-info-title"
    );

    const description = document.getElementById(
        "constellation-info-description"
    );

    if (!button || !dialog || !title || !description) {
        console.error(
            "Visualization info elements not found."
        );
        return;
    }

    button.addEventListener("click", event => {

        title.textContent = "Orbital Visualization";

        description.textContent =
            "Physics-based visualization of major " +
            "mega-constellations distributed across their " +
            "appropriate orbital shells (i.e., altitude, " +
            "inclination, phasing), assuming uniform RAAN " +
            "spacing, inferred from real tracking data. " +
            "Satellite sizes and altitudes are " +
            "scaled for visual clarity.\n\n" +

            "Expand the control panel to set your preferred visualization settings. " +
            "Adjust the simulation rate using the drop-down menu. " +
            "Use the checkboxes to show or hide a " +
            "constellation/shell in the visualization. " +
            "Select a colored square to customize the " +
            "color of a constellation/shell.";

        if (!dialog.open) {
            dialog.showModal();
        }
    });
}

function initializeOrbitControlsToggle() {
    const toggle = document.getElementById(
        "orbit-controls-toggle"
    );

    const content = document.getElementById(
        "orbit-controls-content"
    );

    if (!toggle || !content) return;

    toggle.addEventListener("click", () => {
        const isOpen =
            toggle.getAttribute("aria-expanded") === "true";

        toggle.setAttribute(
            "aria-expanded",
            String(!isOpen)
        );

        content.hidden = isOpen;
    });
}

function changeConstellationColor(name, hexColor) {
    const config = configs.find(c => c.name === name);
    if (!config) return;

    const newColor = parseInt(hexColor.replace("#", ""), 16);

    config.color = newColor;

    // Apply the constellation color to every shell.
    (config.shells || []).forEach(shell => {
        shell.color = newColor;
    });

    const shellGroups =
        orbitGroup.userData.shellGroups?.[name];

    if (shellGroups) {
        Object.values(shellGroups).forEach(group => {
            group.traverse(obj => {
                if (obj.isPoints && obj.material?.color) {
                    obj.material.color.setHex(newColor);
                }
            });
        });
    }

    // Update the main constellation swatch.
    document.querySelectorAll(".constellation-color-picker")
        .forEach(picker => {
            if (picker.dataset.constellationColor === name) {
                picker.style.setProperty("--swatch-color", hexColor);
            }
        });

    // Update all shell swatches belonging to this constellation.
    document.querySelectorAll(".shell-color-picker")
        .forEach(picker => {
            if (picker.dataset.shellConstellation === name) {
                picker.style.setProperty("--swatch-color", hexColor);
            }
        });
}

function changeShellColor(constellationName, shellName, hexColor) {
    const config = configs.find(
        c => c.name === constellationName
    );

    if (!config) return;

    const shell = (config.shells || []).find(
        s => s.name === shellName
    );

    if (!shell) return;

    const newColor = parseInt(hexColor.replace("#", ""), 16);

    // Store the shell-specific color.
    shell.color = newColor;

    // Update only this shell's Three.js objects.
    const shellGroup =
        orbitGroup.userData.shellGroups?.[constellationName]?.[shellName];

    if (shellGroup) {
        shellGroup.traverse(obj => {
            if (obj.isPoints && obj.material?.color) {
                obj.material.color.setHex(newColor);
            }
        });
    }

    // Update only this shell's swatch.
    document.querySelectorAll(".shell-color-picker")
        .forEach(picker => {
            if (
                picker.dataset.shellConstellation === constellationName &&
                picker.dataset.shellColor === shellName
            ) {
                picker.style.setProperty("--swatch-color", hexColor);
            }
        });
}

function initializeColorPalette() {
    const colors = [
        "#ff4d4d", "#ff7950", "#ffad42", "#ffe066",
        "#d9f99d", "#b8e986", "#5cff9d", "#35d6ba",
        "#4de0e1", "#38bdf8", "#4da6ff", "#668cff",
        "#7965ff", "#a66cff", "#d66bff", "#ff66b2",
        "#f472b6", "#ff85a1", "#94a3b8", "#ffffff"
    ];

    const palette = document.createElement("div");
    palette.id = "constellation-palette";
    palette.className = "color-palette";
    palette.setAttribute("role", "group");
    palette.setAttribute("aria-label", "Choose constellation color");
    palette.hidden = true;

    colors.forEach(color => {
        const button = document.createElement("button");
        button.type = "button";
        button.className = "palette-color";
        button.style.backgroundColor = color;
        button.dataset.color = color;
        button.title = color;
        button.setAttribute("aria-label", `Choose ${color}`);
        palette.appendChild(button);
    });

    document.body.appendChild(palette);

    let activeSwatch = null;
    let pendingFrame = 0;

    function closePalette() {
        if (activeSwatch) {
            activeSwatch.setAttribute("aria-expanded", "false");
        }

        palette.hidden = true;
        activeSwatch = null;
    }

    let viewportTimer = 0;

    function positionPalette() {
        if (!activeSwatch) return;

        const vv = window.visualViewport;

        // Visible viewport in document coordinates.
        const left = vv ? vv.pageLeft : window.scrollX;
        const top = vv ? vv.pageTop : window.scrollY;
        const width = vv ? vv.width : window.innerWidth;
        const height = vv ? vv.height : window.innerHeight;

        const padding = 8;
        const gap = 8;

        palette.style.maxWidth =
            `${Math.max(0, width - 2 * padding)}px`;

        // Swatch position in document coordinates.
        const rect = activeSwatch.getBoundingClientRect();
        const swatchX = rect.left + window.scrollX;
        const swatchTop = rect.top + window.scrollY;
        const swatchBottom = rect.bottom + window.scrollY;

        const pw = palette.offsetWidth;
        const ph = palette.offsetHeight;

        const minX = left + padding;
        const maxX = Math.max(minX, left + width - pw - padding);

        const minY = top + padding;
        const maxY = Math.max(minY, top + height - ph - padding);

        const x = Math.max(minX, Math.min(swatchX, maxX));

        const below = swatchBottom + gap;
        const above = swatchTop - ph - gap;

        const y = Math.max(
            minY,
            Math.min(below <= maxY ? below : above, maxY)
        );

        palette.style.left = `${x}px`;
        palette.style.top = `${y}px`;
    }

    function schedulePosition() {
        if (!activeSwatch) return;

        // Wait for pinch zoom / viewport movement to settle.
        clearTimeout(viewportTimer);

        viewportTimer = setTimeout(() => {
            positionPalette();
        }, 180);
    }

    document.addEventListener("click", event => {

        const swatch = event.target.closest(
            ".constellation-color-picker"
        );

        if (swatch) {
            if (activeSwatch === swatch) {
                closePalette();
                return;
            }

            closePalette();
            activeSwatch = swatch;

            palette.hidden = false;
            swatch.setAttribute("aria-expanded", "true");

            positionPalette();
            return;
        }

        const choice = event.target.closest(".palette-color");

        if (choice && activeSwatch) {
            const color = choice.dataset.color;

            if (activeSwatch.classList.contains("shell-color-picker")) {

                // Change only the selected shell.
                const constellationName =
                    activeSwatch.dataset.shellConstellation;

                const shellName =
                    activeSwatch.dataset.shellColor;

                changeShellColor(
                    constellationName,
                    shellName,
                    color
                );

            } else {

                // Change the entire constellation.
                const name =
                    activeSwatch.dataset.constellationColor;

                changeConstellationColor(name, color);
            }

            closePalette();
            return;
        }

        if (!palette.contains(event.target)) {
            closePalette();
        }
    });

    document.addEventListener("keydown", event => {
        if (event.key === "Escape" && activeSwatch) {
            const swatch = activeSwatch;
            closePalette();
            swatch.focus({ preventScroll: true });
        }
    });

    // Reposition instead of dismissing during viewport movement.
    window.addEventListener("resize", schedulePosition);
    window.addEventListener("scroll", schedulePosition, true);

    if (window.visualViewport) {
        window.visualViewport.addEventListener(
            "resize", schedulePosition
        );

        window.visualViewport.addEventListener(
            "scroll", schedulePosition
        );
    }
}

function setShellVisibility(constellationName, shellName, visible) {

    // Update the saved visibility state
    orbitVisibility[constellationName][shellName] = visible;

    // Find the corresponding Three.js group
    const shellGroup =
        orbitGroup.userData.shellGroups?.[constellationName]?.[shellName];

    // Toggle rendering without rebuilding geometry
    if (shellGroup) {
        shellGroup.visible = visible;
    }
}


function updateConstellationCheckbox(constellationName) {

    const container = document.getElementById(
        "orbit-controls-content"
    );

    const parentCheckbox = container.querySelector(
        `[data-constellation-toggle="${constellationName}"]`
    );

    const shellCheckboxes = Array.from(
        container.querySelectorAll("[data-shell-constellation]")
    ).filter(input =>
        input.dataset.shellConstellation === constellationName
    );

    if (!parentCheckbox || shellCheckboxes.length === 0) return;

    const enabledCount = shellCheckboxes.filter(
        input => input.checked
    ).length;

    parentCheckbox.checked =
        enabledCount === shellCheckboxes.length;

    parentCheckbox.indeterminate =
        enabledCount > 0 &&
        enabledCount < shellCheckboxes.length;
}


function handleOrbitControlChange(event) {

    const target = event.target;

    // ---------------------------------
    // CONSTELLATION CHECKBOX
    // ---------------------------------

    if (target.matches("[data-constellation-toggle]")) {

        const constellationName =
            target.dataset.constellationToggle;

        const visible = target.checked;

        // Enable/disable every shell in this constellation
        configs.find(config =>
            config.name === constellationName
        )?.shells.forEach(shell => {

            setShellVisibility(
                constellationName,
                shell.name,
                visible
            );

            // Keep child checkboxes synchronized
            const childCheckbox = Array.from(
                document.querySelectorAll("[data-shell-constellation]")
            ).find(input =>
                input.dataset.shellConstellation === constellationName &&
                input.dataset.shellName === shell.name
            );

            if (childCheckbox) {
                childCheckbox.checked = visible;
            }
        });

        updateConstellationCheckbox(constellationName);

        return;
    }

    // ---------------------------------
    // INDIVIDUAL SHELL CHECKBOX
    // ---------------------------------

    if (target.matches("[data-shell-constellation]")) {

        const constellationName =
            target.dataset.shellConstellation;

        const shellName =
            target.dataset.shellName;

        setShellVisibility(
            constellationName,
            shellName,
            target.checked
        );

        updateConstellationCheckbox(constellationName);
    }
}


function handleOrbitControlAction(action) {

    const visible = action === "show-all";

    configs.forEach(config => {

        config.shells.forEach(shell => {

            setShellVisibility(
                config.name,
                shell.name,
                visible
            );

        });

        updateConstellationCheckbox(config.name);
    });

    // Synchronize all checkboxes
    document.querySelectorAll(
        "#orbit-controls-content input[type='checkbox']"
    ).forEach(checkbox => {
        checkbox.checked = visible;
        checkbox.indeterminate = false;
    });
}

// =============================
// PHYSICS CONFIGURATION
// =============================

// Satellite speed scalar
const SATELLITE_SPEED_SCALAR = 1;

// Physical constants
const EARTH_RADIUS_KM = 6378.0;
const EARTH_MU = 398600.4418;
const EARTH_J2 = 1.08263e-3;
const EARTH_EQUATORIAL_RADIUS_KM = 6378.137;

// Physical Earth rotation rate (rad/sec)
const EARTH_ROTATION_RAD_PER_SEC = 7.2921159e-5;

// Simulation speed
// 1 = real time
// 60 = 1 simulated minute per real second
// 96 = 1 day is 15 minutes
let SIM_SPEED = 144;

// Calculate circular orbital period (hours)
function calculateOrbitalPeriod(altitudeKm) {

    const orbitalRadius = EARTH_RADIUS_KM + altitudeKm;

    const periodSeconds =
        2 * Math.PI *
        Math.sqrt(Math.pow(orbitalRadius, 3) / EARTH_MU);

    return periodSeconds / 3600;
}

// Orbital angular rate (rad/s)
function calculateOrbitalRate(altitudeKm) {

    const periodHours = calculateOrbitalPeriod(altitudeKm);

    return (2 * Math.PI) / (periodHours * 3600);
}

// Nodal precession rate (rad/s)
function calculateNodalPrecessionRate(altitudeKm, inclinationDeg) {

    const a = EARTH_EQUATORIAL_RADIUS_KM + altitudeKm;

    const inclination =
        THREE.MathUtils.degToRad(inclinationDeg);

    const meanMotion =
        Math.sqrt(EARTH_MU / Math.pow(a, 3));

    return (
        -1.5 *
        EARTH_J2 *
        meanMotion *
        Math.pow(EARTH_EQUATORIAL_RADIUS_KM / a, 2) *
        Math.cos(inclination)
    );
}

// =============================
// VISUALIZATION LEGEND
// =============================

function renderConstellationLegend() {

    const legend = document.getElementById("constellation-legend");

    if (!legend) {
        console.warn("Constellation legend element not found.");
        return;
    }

    // Build one legend entry for each constellation in configs
    const legendItems = configs.map(config => {

        // Convert the numeric Three.js hex color into a CSS hex string
        const colorHex = `#${config.color.toString(16).padStart(6, "0")}`;
        const legName = config.leg_name || config.name;

        return `
            <div class="legend-item">
                <button type="button"
                    class="constellation-color-picker"
                    data-constellation-color="${config.name}"
                    style="--swatch-color: ${colorHex}"
                    title="Change ${config.leg_name} color"
                    aria-label="Change ${config.leg_name} color">
                </button>
                <span class="legend-name">${legName}</span>
            </div>
        `;
    }).join("");

    legend.innerHTML = `
        <div class="legend-title">Orbital Visualization</div>

        <div class="legend-caption">
            Physics-based visualization of major mega-constellations distributed  
            across their appropriate orbital shells (i.e., altitude, 
            inclination), assuming uniform RAAN spacing, inferred from real 
            tracking data.  Satellite sizes, altitudes, and speeds are scaled 
            for visual clarity.
        </div>

        <div class="legend-items">
            ${legendItems}
        </div>
    `;
}

// =============================
// DATA LOADING
// =============================

async function loadData() {

    const response = await fetch("https://raw.githubusercontent.com/djfitz3999/megaconstellation_dashboard/data/data/satellite_counts.json?cache=" + Date.now());
    // const response = await fetch("data/satellite_counts.json");  // For local testing
    const data = await response.json();
    currentDataTimestamp = data.last_updated_utc;

    try {
        await loadSatelliteHistory();
    } catch (error) {
        console.error(
            "Failed to load satellite history:",
            error
        );

        satelliteHistory = [];
    }

    constellationCounts = {
        Starlink: data.constellations.Starlink.total_in_orbit,
        AmazonLeo: data.constellations.AmazonLeo.total_in_orbit,
        Qianfan: data.constellations.Qianfan.total_in_orbit,
        Guowang: data.constellations.Guowang.total_in_orbit,
        Starshield: data.constellations.Starshield.total_in_orbit,
        PWSA: data.constellations.PWSA.total_in_orbit,
        Jilin: data.constellations.Jilin.total_in_orbit,
        OneWeb: data.constellations.OneWeb.total_in_orbit,
        Spire: data.constellations.Spire.total_in_orbit,
        Planet: data.constellations.Planet.total_in_orbit,
        Iridium: data.constellations.Iridium.total_in_orbit,
        Globalstar: data.constellations.Globalstar.total_in_orbit,
        Orbcomm: data.constellations.Orbcomm.total_in_orbit,
        Strela1M: data.constellations.Strela1M.total_in_orbit,
        Strela3: data.constellations.Strela3.total_in_orbit
    };

    animateCounter("starlink-count", constellationCounts.Starlink);
    animateCounter("amazonleo-count", constellationCounts.AmazonLeo);
    animateCounter("qianfan-count", constellationCounts.Qianfan);
    animateCounter("guowang-count", constellationCounts.Guowang);
    animateCounter("starshield-count", constellationCounts.Starshield);
    animateCounter("pwsa-count", constellationCounts.PWSA);
    animateCounter("jilin-count", constellationCounts.Jilin);
    animateCounter("oneweb-count", constellationCounts.OneWeb);
    animateCounter("spire-count", constellationCounts.Spire);
    animateCounter("planet-count", constellationCounts.Planet);
    animateCounter("iridium-count", constellationCounts.Iridium);
    animateCounter("globalstar-count", constellationCounts.Globalstar);
    animateCounter("orbcomm-count", constellationCounts.Orbcomm);
    animateCounter("strela1m-count", constellationCounts.Strela1M);
    animateCounter("strela3-count", constellationCounts.Strela3);

    renderHistoryIndicators();

    document.getElementById("lastUpdate").textContent =
        formatEasternTime(data.last_updated_utc);

    updateTimers(data.last_updated_utc);

    buildConstellationOrbits();   // build visualization
    // testConstellationOrbits();
}

let constellationInfo = {};

async function loadConstellationInfo() {
    try {
        const response = await fetch(
            "./data/constellation_info.json"
        );

        if (!response.ok) {
            throw new Error(
                `HTTP ${response.status}`
            );
        }

        constellationInfo = await response.json();

        // Create the shared dialog and constellation info buttons
        initializeConstellationInfo();

        // Attach the visualization info button AFTER the dialog exists
        initializeVisualizationInfo();

    } catch (error) {
        console.error(
            "Failed to load constellation descriptions:",
            error
        );
    }
}

// =============================
// HISTORY LOADING
// =============================

let satelliteHistory = [];

async function loadSatelliteHistory() {
    const response = await fetch(
        "data/satellite_history.json"
    );

    // Remote version:
    // const response = await fetch(
    //   "https://raw.githubusercontent.com/djfitz3999/megaconstellation_dashboard/data/data/satellite_history.json?cache=" + Date.now()
    // );

    if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
    }

    const data = await response.json();

    if (!Array.isArray(data.snapshots)) {
        throw new Error("Invalid satellite history");
    }

    satelliteHistory = data.snapshots;
}

let selectedHistoryDays = 7;    // Default to 7 days for historical change calculations
let currentDataTimestamp = null;

function getHistoricalChange(name, currentCount, days) {

    if (!Number.isFinite(currentCount)) return null;
    if (!currentDataTimestamp) return null;

    const target =
        Date.parse(currentDataTimestamp) -
        days * 86400000;

    let previous = null;

    for (const snapshot of satelliteHistory) {

        const time = Date.parse(snapshot.timestamp_utc);

        if (time <= target) {
            previous = snapshot;
        } else {
            break;
        }
    }

    if (!previous) return null;

    const oldCount = name === "AmazonLeo"
        ? previous.constellations.AmazonLeo ?? previous.constellations.Kuiper
        : previous.constellations[name];

    if (!Number.isFinite(oldCount)) return null;

    return currentCount - oldCount;
}

function formatHistoryChange(change) {
    if (change === null) {
        return '<span class="history-change history-unavailable">N/A</span>';
    }

    if (change > 0) {
        return `<span class="history-change history-up">▲ +${change.toLocaleString()}</span>`;
    }

    if (change < 0) {
        return `<span class="history-change history-down">▼ −${Math.abs(change).toLocaleString()}</span>`;
    }

    return '<span class="history-change history-flat">— 0</span>';
}

function renderHistoryIndicators() {
    if (!constellationCounts) return;

    configs.forEach(config => {
        const name = config.name;
        const countId = `${name.toLowerCase()}-count`;
        const countElement = document.getElementById(countId);

        if (!countElement) return;

        const change = getHistoricalChange(
            name,
            constellationCounts[name],
            selectedHistoryDays
        );

        let indicator = document.getElementById(`${countId}-history`);

        // Create a shared row for the counter and indicator
        if (!indicator) {
            const row = document.createElement("div");
            row.className = "counter-row";

            countElement.parentNode.insertBefore(row, countElement);
            row.appendChild(countElement);

            indicator = document.createElement("span");
            indicator.id = `${countId}-history`;
            row.appendChild(indicator);
        }

        indicator.innerHTML = formatHistoryChange(change);
    });
}

function initializeHistorySelector() {

    const selector =
        document.getElementById("history-period");

    if (!selector) return;

    selector.addEventListener("change", () => {

        selectedHistoryDays = Number(selector.value);

        renderHistoryIndicators();
    });
}

function formatEasternTime(timestamp) {

  const date = new Date(timestamp)

  return date.toLocaleString("en-US", {
    timeZone: "America/New_York",
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
    second: "2-digit",
    timeZoneName: "short"
  })
}

function updateTimers(timestamp) {

    const last = new Date(timestamp);
    const now = new Date();
    const cadenceHours = 24;
    const next = new Date(last.getTime() + cadenceHours * 3600000);

    let diff = next - now;

    if (diff <= 0) {
        document.getElementById('nextUpdate').textContent = "Update due now";
        return;
    }

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const mins = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));

    document.getElementById('nextUpdate').textContent =
        `${days}d ${hours}h ${mins}m`;
}

function animateCounter(id, target) {

    let element = document.getElementById(id);
    let current = 0;
    let increment = Math.ceil(target / 120);

    let interval = setInterval(() => {

        current += increment;

        if (current >= target) {
            current = target;
            clearInterval(interval);
        }

        element.innerText = current.toLocaleString();

    }, 20);
}

// =============================
// UPDATE BUTTON
// =============================

function updateData() {

  window.open(
    "https://github.com/djfitz3999/megaconstellation_dashboard/actions/workflows/update_counts.yml",
    "_blank"
  );
}

const isCreator = window.location.search.includes("admin=true")

if (!isCreator) {
    document.getElementById("update-btn").style.display = "none"
}
else {
    document.getElementById('update-btn').onclick = updateData;
}

// =============================
// STARFIELD SCENE
// =============================

const backgroundScene = new THREE.Scene()

const backgroundCamera = new THREE.PerspectiveCamera(
  75,
  window.innerWidth / window.innerHeight,
  0.1,
  1000
)

const backgroundRenderer = new THREE.WebGLRenderer({
  canvas: document.getElementById("starfield"),
  alpha: true
})

backgroundRenderer.setSize(window.innerWidth, window.innerHeight)

backgroundCamera.position.z = 260

const starGeometry = new THREE.BufferGeometry()
const starCount = 2000

const starPositions = []

for (let i = 0; i < starCount; i++) {

  starPositions.push(
    (Math.random() - 0.5) * 2000,
    (Math.random() - 0.5) * 2000,
    (Math.random() - 0.5) * 2000
  )
}

starGeometry.setAttribute(
  "position",
  new THREE.Float32BufferAttribute(starPositions, 3)
)

const starMaterial = new THREE.PointsMaterial({
  color: 0xffffff,
  size: 1
})

const stars = new THREE.Points(starGeometry, starMaterial)
backgroundScene.add(stars)

// =============================
// EARTH SCENE — SEPARATE CANVAS
// =============================

const scene = new THREE.Scene();

const canvasContainer = document.querySelector(".orbit-visualization");
const canvas = document.getElementById("earth-canvas");

if (!canvasContainer || !canvas) {
    throw new Error("Earth visualization container or canvas not found.");
}

const camera = new THREE.PerspectiveCamera(
    50,
    canvasContainer.clientWidth / canvasContainer.clientHeight,
    0.1,
    2000
);

camera.position.z = 500;

const renderer = new THREE.WebGLRenderer({
    canvas: canvas,
    alpha: true,
    antialias: true
});

renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
renderer.setClearColor(0x000000, 0);

// =============================
// EARTH WITH CITY LIGHTS
// =============================

const textureLoader = new THREE.TextureLoader()

const earthDay = textureLoader.load("./textures/nasa_blue_marble.jpg")
const earthNight = textureLoader.load("./textures/nasa_blue_marble_night.jpg")
earthDay.colorSpace = THREE.SRGBColorSpace;
earthNight.colorSpace = THREE.SRGBColorSpace;

const earthGeometry = new THREE.SphereGeometry(earthRadius, earthRadius, earthRadius)

const earthMaterial = new THREE.ShaderMaterial({

    uniforms: {
        dayMap: { value: earthDay },
        nightMap: { value: earthNight },

        // Direction from the center of Earth toward the Sun
        sunDirection: {
            value: new THREE.Vector3(100, 10, 0).normalize()
        }
    },

    vertexShader: `
        varying vec2 vUv;
        varying vec3 vWorldNormal;

        void main() {

            vUv = uv;

            // Transform the surface normal into world coordinates
            vWorldNormal = normalize(mat3(transpose(inverse(modelMatrix))) * normal);

            gl_Position = projectionMatrix *
                          modelViewMatrix *
                          vec4(position, 1.0);
        }
    `,

    fragmentShader: `
        uniform sampler2D dayMap;
        uniform sampler2D nightMap;
        uniform vec3 sunDirection;

        varying vec2 vUv;
        varying vec3 vWorldNormal;

        void main() {

            // Surface orientation relative to the Sun
            float sunAngle = dot(
                normalize(vWorldNormal),
                normalize(sunDirection)
            );

            // Smooth transition around the day/night boundary
            float dayBlend = smoothstep(-0.10, 0.10, sunAngle);

            // Sample both Earth textures
            vec3 dayColor = texture2D(dayMap, vUv).rgb;
            vec3 nightColor = texture2D(nightMap, vUv).rgb;

            // Illuminate the daytime surface
            float daylight = max(sunAngle, 0.0);
            dayColor *= (0.12 + 1.5 * daylight);

            // Keep city lights visible on the night side
            nightColor *= 1.5;

            // Blend between the two textures
            vec3 finalColor = mix(
                nightColor,
                dayColor,
                dayBlend
            );

            gl_FragColor = vec4(finalColor, 1.0);
        }
    `
});
const earth = new THREE.Mesh(earthGeometry, earthMaterial)
scene.add(earth)

// Adjust renderer and camera to the visualization container
function resizeScene() {

    const width = canvasContainer.clientWidth
    const height = canvasContainer.clientHeight

    if (!width || !height) return

    renderer.setSize(width, height, false)

    camera.aspect = width / height
    camera.updateProjectionMatrix()
}
const resizeObserver = new ResizeObserver(resizeScene)
resizeObserver.observe(canvasContainer)
resizeScene()

// // =============================
// // ATMOSPHERE
// // =============================

// const glowGeometry = new THREE.SphereGeometry(52,64,64)

// const glowMaterial = new THREE.MeshBasicMaterial({
//   color:0x4da6ff,
//   transparent:true,
//   opacity:0.15
// })

// const atmosphere = new THREE.Mesh(glowGeometry, glowMaterial)

// scene.add(atmosphere)

// =============================
// LIGHTING
// =============================

// // Sunlight
// const sunLight = new THREE.DirectionalLight(0xffffff, 1.2)
// sunLight.position.set(100,10,0)
// scene.add(sunLight)

// soft ambient light
const ambient = new THREE.AmbientLight(0x333333)
scene.add(ambient)

// =============================
// CONSTELLATION ORBITS
// =============================

const orbitGroup = new THREE.Group()
scene.add(orbitGroup)

function buildConstellationOrbits() {

    console.log("Building constellation orbits...");
    console.log("Satellite counts:", constellationCounts);
    console.log("Configurations:", configs);

    if (!constellationCounts) {
        console.error("No constellation counts available!");
        return;
    }

    // ---------------------------------
    // 1. CLEAR EXISTING ORBITAL POPULATIONS
    // ---------------------------------

    while (orbitGroup.children.length > 0) {

        const oldGroup = orbitGroup.children[0];

        oldGroup.traverse(obj => {

            obj.geometry?.dispose();

            if (Array.isArray(obj.material)) {
                obj.material.forEach(m => m.dispose());
            } else {
                obj.material?.dispose();
            }
        });

        orbitGroup.remove(oldGroup);
    }

    // Store every orbital plane here for the animation loop
    orbitGroup.userData.animatedPlanes = [];

    // Store shell groups for visibility controls
    orbitGroup.userData.shellGroups = {};   

    // ---------------------------------
    // 2. ITERATE THROUGH CONSTELLATIONS
    // ---------------------------------

    configs.forEach(config => {

        // Initialize shell group entries for this constellation
        orbitGroup.userData.shellGroups[config.name] = {};

        const totalSatellites =
            constellationCounts[config.name] || 0;

        if (totalSatellites <= 0) return;

        // ---------------------------------
        // 3. ALLOCATE SATELLITES TO SHELLS
        // ---------------------------------

        const shells = config.shells;

        if (!Array.isArray(shells) || shells.length === 0) {
            console.error(
                `${config.name}: missing or invalid shells configuration`,
                config
            );
            return;
        }

        const totalPercent = shells.reduce(
            (sum, shell) => sum + shell.percent,
            0
        );

        if (totalPercent <= 0) {
            console.warn(`${config.name}: invalid shell percentages`);
            return;
        }

        if (Math.abs(totalPercent - 100) > 0.01) {
            console.warn(
                `${config.name}: shell percentages sum to ${totalPercent}%, not 100%. Normalizing.`
            );
        }

        // Largest-remainder allocation:
        // guarantees shell counts sum exactly to totalSatellites.

        const allocations = shells.map(shell => {

            const exactCount =
                totalSatellites * shell.percent / totalPercent;

            return {
                shell,
                count: Math.floor(exactCount),
                remainder: exactCount - Math.floor(exactCount)
            };
        });

        let remaining =
            totalSatellites -
            allocations.reduce((sum, item) => sum + item.count, 0);

        const rankedAllocations = [...allocations].sort(
            (a, b) => b.remainder - a.remainder
        );

        for (let i = 0; i < remaining; i++) {
            rankedAllocations[i].count++;
        }

        // ---------------------------------
        // 4. BUILD EACH SHELL
        // ---------------------------------

        allocations.forEach(allocation => {

            const shell = allocation.shell;
            const shellSatellites = allocation.count;

            if (shellSatellites <= 0) return;

            const planeCount = shell.planes;

            if (!Number.isInteger(planeCount) || planeCount < 1) {
                console.warn(
                    `${config.name} ${shell.name}: invalid plane count`
                );
                return;
            }

            const inclination =
                THREE.MathUtils.degToRad(shell.inclinationDeg);

            const orbitalRate =
                calculateOrbitalRate(shell.altitudeKm);

            const nodalRate =
                calculateNodalPrecessionRate(
                    shell.altitudeKm,
                    shell.inclinationDeg
                );

            // ---------------------------------
            // 5. CREATE SHELL GROUP
            // ---------------------------------

            const shellGroup = new THREE.Group();

            // Apply the user's current visibility selection
            shellGroup.visible =
                orbitVisibility[config.name]?.[shell.name] ?? true;

            orbitGroup.add(shellGroup);

            // Save a reference so the UI can toggle this shell
            orbitGroup.userData.shellGroups[config.name][shell.name] = shellGroup;
            /* Conceptual look up functionality for visualization settings:
            orbitGroup.userData.shellGroups = {
                Starlink: {
                    Starlink_G1_Group1: shellGroup1,
                    Starlink_G2A_Group6: shellGroup2
                },
                AmazonLeo: {
                    Kuiper_KP1-C: shellGroup3
                }
            };
            */

            // Avoid empty orbital planes when there are
            // fewer satellites than configured planes.
            const activePlaneCount = Math.min(
                planeCount,
                shellSatellites
            );

            const baseCount = Math.floor(
                shellSatellites / activePlaneCount
            );

            const remainder =
                shellSatellites % activePlaneCount;

            // ---------------------------------
            // 6. BUILD EACH ORBITAL PLANE
            // ---------------------------------

            for (let p = 0; p < activePlaneCount; p++) {

                const satellitesInPlane =
                    baseCount + (p < remainder ? 1 : 0);

                // RAAN group: distributes planes around Earth's Y axis
                const raanGroup = new THREE.Group();

                const raanOffset =
                    THREE.MathUtils.degToRad(shell.raanOffset ?? 0);

                const raan =
                    raanOffset +
                    (2 * Math.PI * p) / activePlaneCount;

                raanGroup.rotation.y = raan;

                // Inclination group: tilts the orbital plane
                const inclinationGroup = new THREE.Group();

                inclinationGroup.rotation.x = inclination;

                // ---------------------------------
                // 7. GENERATE SATELLITE POSITIONS
                // ---------------------------------

                const positions = [];

                // Stagger adjacent orbital planes by a fraction
                // of the in-plane satellite spacing.
                // Defaults to 0.7 if phaseFraction undefined in configs
                // @notes: 0.5 and 1.0 just seem to change periodicity of 
                // polar convergence, but a "prime-ish" value removes
                // visual periodicity
                const phaseFraction = shell.phaseFraction ?? 0.7;

                const satelliteSpacing =
                    (2 * Math.PI) / satellitesInPlane;

                const planePhaseOffset =
                    p * phaseFraction * satelliteSpacing;

                for (let s = 0; s < satellitesInPlane; s++) {

                    const angle =
                        (2 * Math.PI * s) / satellitesInPlane
                        + planePhaseOffset;

                    positions.push(
                        Math.cos(angle) * shell.visualRadius,
                        0,
                        -Math.sin(angle) * shell.visualRadius
                    );
                }

                const geometry = new THREE.BufferGeometry();

                geometry.setAttribute(
                    "position",
                    new THREE.Float32BufferAttribute(positions, 3)
                );

                const material = new THREE.PointsMaterial({
                    color: shell.color ?? config.color,
                    size: satSize,
                    sizeAttenuation: true
                });

                const satellites = new THREE.Points(
                    geometry,
                    material
                );

                // ---------------------------------
                // 8. ASSEMBLE THE GROUP HIERARCHY
                // ---------------------------------

                inclinationGroup.add(satellites);
                raanGroup.add(inclinationGroup);
                shellGroup.add(raanGroup);

                // Save the parameters for animation
                raanGroup.userData = {
                    constellation: config.name,
                    shell: shell.name,
                    altitudeKm: shell.altitudeKm,
                    orbitalRate,
                    nodalRate,
                    satellites
                };

                orbitGroup.userData.animatedPlanes.push(
                    raanGroup
                );
            }

            console.log(
                `${config.name} | ${shell.name}: ` +
                `${shellSatellites} satellites, ` +
                `${activePlaneCount}/${planeCount} populated planes, ` +
                `${calculateOrbitalPeriod(shell.altitudeKm).toFixed(2)} hour period`
            );
        });

        console.log(
            `${config.name}: ${totalSatellites} total satellites`
        );
    });
}


// const testOrbit = new THREE.Group();
// testOrbit.rotation.y = THREE.MathUtils.degToRad(90);
// scene.add(testOrbit);
// let testSatellites = null;
// function testConstellationOrbits() {

//     const testInclination = new THREE.Group();
//     testInclination.rotation.x =
//         THREE.MathUtils.degToRad(52);

//     const positions = [];

//     for (let s = 0; s < 24; s++) {

//         const angle = 2 * Math.PI * s / 24;

//         positions.push(
//             150 * Math.cos(angle),
//             0,
//             -150 * Math.sin(angle)
//         );
//     }

//     const geometry = new THREE.BufferGeometry();

//     geometry.setAttribute(
//         "position",
//         new THREE.Float32BufferAttribute(positions, 3)
//     );

//     const material = new THREE.PointsMaterial({
//         color: 0x4da6ff,
//         size: 5
//     });

//     testSatellites = new THREE.Points(
//         geometry,
//         material
//     );

//     testInclination.add(testSatellites);
//     testOrbit.add(testInclination);
// }

// =============================
// ANIMATION LOOP
// =============================

let lastFrameTime = null;

function animate(timestamp) {

    requestAnimationFrame(animate);

    if (lastFrameTime === null) {
        lastFrameTime = timestamp;
    }

    const deltaSeconds = Math.min(
        (timestamp - lastFrameTime) / 1000,
        0.1
    );

    lastFrameTime = timestamp;

    // Simulated time elapsed this frame
    const simDelta = deltaSeconds * SIM_SPEED;

    // Background stars 
    // Reference rates: 0.0004 and 0.00015 rad/frame
    // at 60 FPS and SIM_SPEEDx simulation speed
    // const starTimeScale = simDelta / SIM_SPEED;
    // stars.rotation.y += 0.0005 * 60 * starTimeScale;
    // stars.rotation.x += 0.0002 * 60 * starTimeScale;
    // backgroundRenderer.render(
    //     backgroundScene,
    //     backgroundCamera
    // );   
    // Background stars
    // Reference rotation rates at 180x simulation speed
    const starSpeedScale = SIM_SPEED / 180;

    stars.rotation.y += 0.004 * deltaSeconds * starSpeedScale;
    stars.rotation.x += 0.0015 * deltaSeconds * starSpeedScale;

    backgroundRenderer.render(
        backgroundScene,
        backgroundCamera
    );

    // Earth rotates around its north-south axis
    earth.rotation.y +=
        EARTH_ROTATION_RAD_PER_SEC * simDelta;

    // Update every orbital plane
    orbitGroup.userData.animatedPlanes?.forEach(raanGroup => {

        // Satellites orbit within their inclined plane
        raanGroup.userData.satellites.rotation.y +=
            raanGroup.userData.orbitalRate * simDelta / SATELLITE_SPEED_SCALAR;

        // Entire orbital plane slowly precesses around Earth's Y axis
        raanGroup.rotation.y +=
            raanGroup.userData.nodalRate * simDelta / SATELLITE_SPEED_SCALAR;
    });

    // Test
    // if (testSatellites) {
    //     testSatellites.rotation.y += 0.001;
    // }

    // Camera
    camera.position.x = Math.sin(Date.now() * 0.0001) * 10;
    camera.lookAt(scene.position);

    renderer.render(scene, camera);
}

// renderConstellationLegend(); // OBE
renderOrbitControls();
initializeOrbitControlsToggle();
initializeColorPalette();
initializeHistorySelector();
loadConstellationInfo();
requestAnimationFrame(animate);
loadData().catch(error => {
    console.error("Error loading satellite data:", error);
});
