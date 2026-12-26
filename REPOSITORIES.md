# Union-RP repository map

## Global project

`sbox/union-rp/` is the global Union-RP repository. Each child below is an independent Git repository under `kitotake` and is included as a submodule, so the complete project opens together while modules can still be selected and developed independently.

| Repository | Responsibility |
| --- | --- |
| `union-sbox-framework` | Union framework core, module lifecycle, shared contracts, permissions, and common helpers |
| `union-sbox-gamemode` | Union-RP gamemode and server composition |
| `union-sbox-characters` | Character identity and lifecycle |
| `union-sbox-inventory` | Items, inventory state, and interactions |
| `union-sbox-jobs` | Job definitions, changes, and permissions |
| `union-sbox-economy` | Wallet, bank, and transactions |
| `union-sbox-ui` | HUD and roleplay menus |

The seven module repositories are already created and pushed. This parent repository tracks their selected commits as submodules.

## Module contract

Each module repository should keep its `README.md` current with purpose, API, dependencies, events, configuration, and data ownership. Add-on manifests declare the module id, supported gamemode, and dependencies.

The server remains authoritative for money, permissions, inventory, and other sensitive state. Modules use documented APIs or events; they do not reach into another module's private tables.

The `roleplaydev.roleplay` package is the current Lua runtime and s&box API bridge. Union-RP owns its framework and gameplay systems and does not derive from that package's DarkRP gameplay.

## Working with an AI on one module

For a focused task, select the target GitHub repository. Its README should carry the context needed to work on that module:

1. What the module owns and what it must not own.
2. The core API version it expects.
3. Public functions, events, and network messages.
4. Data ownership and persistence rules.
5. Files and modules it depends on.
6. The requested change and how to recognize completion.

Attach the framework repository too when changing a shared contract, module loading, server security, or cross-module behavior. Routine changes inside inventory can stay focused on the inventory repository when its README fully documents the interfaces it needs.

## Integration boundary

The runtime does not pull GitHub repositories into a server by itself. A future installer or umbrella repository must pin compatible module versions and place the selected sources under the runtime's `roleplay/lua/` directory.
