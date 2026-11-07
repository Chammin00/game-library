# Xbox PC App & Game Library — Clean-Room Tailwind/React Visual Reconstruction

> **Baseline Directive (#8)**: `"Write a clean Tailwind/React component that looks exactly like this."`
> **Architecture**: Reconstructed 100% from visual appearance, spatial grid, and surface optics alone—completely bypassing legacy Electron / React-Native-Windows DOM trees and hashed CSS stylesheets.

---

## 1. Overview & Clean-Room Architecture

This project serves as the reference implementation for **Workspace Baseline #8 (Visual-to-Code UI Reconstruction)** inside `g:\My Drive\Antigravity\Projects\Game Library`:

- **Clean-Room Component Source**: [`XboxGameLibrary.jsx`](./XboxGameLibrary.jsx) & [`app.js`](./app.js)
- **Fullscreen Enterprise Shell**: [`index.html`](./index.html) & [`styles.css`](./styles.css) ($100\text{vw} \times 100\text{vh}$, collapsible `280px <-> 64px` left rail, sticky `52px` global `Ctrl+K` command bar, and Multi-Dock Left/Center/Right Inspector).
- **Live MCP Telemetry Bridge**: [`mcp_xbox_sync.py`](./mcp_xbox_sync.py) -> [`mcp_xbox_telemetry.json`](./mcp_xbox_telemetry.json)

---

## 2. Live Model Context Protocol (MCP) Integration

| MCP Server | Bound Capability in Xbox Game Library | Live Local Data Source |
| :--- | :--- | :--- |
| **`game-capture`** | Real-time Xbox Game Bar DVR status, `Win+Alt+G` (`xbox_record_clip`) & `Win+Alt+PrtScn` triggers, and NVIDIA RTX 4080 thermal/VRAM telemetry. | `C:\Users\chase\Videos\Captures` & `C:\Users\chase\Videos\NVIDIA` (`Gears of War: E-Day`, `Beast of Reincarnation`, `Unity 6 DX12`) |
| **`game-studio`** | Direct project enumeration and PIE launch integration for Unreal Engine 5.8 and Unity 6.4 (`6000.4.7f1`) local builds. | `G:\My Drive\Antigravity\Projects\game studio` (`ShadowBlade UE5`, `Tekken x Naraka x NG`, `Paper Ronin: Expedition 33`) |
| **`puppeteer`** | Headless Chromium visual verification and clean-room screenshot capture (`1440x900`). | Automated UI rendering & layout verification |

---

## 3. Quick Start & Verification

### Refresh Live MCP Telemetry
```powershell
Set-Location "g:\My Drive\Antigravity\Projects\Game Library"
python mcp_xbox_sync.py
```

### Run Automated Anti-Slop Compliance Audit
```powershell
Set-Location "g:\My Drive\Antigravity\Projects\Game Library"
& "G:\My Drive\Antigravity\Projects\ai slop\Invoke-AntiSlopAudit.ps1" -Path "g:\My Drive\Antigravity\Projects\Game Library"
```
