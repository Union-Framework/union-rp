# Union-RP

Union-RP is the global s&box project. The s&box application lives outside this project; this folder groups the project documentation and its independently versioned module repositories.

## Current decisions

- **Game:** s&box.
- **Project name:** Union-RP.
- **Gameplay code:** Lua through the `roleplaydev.roleplay` Lua runtime package.
- **Framework ownership:** Union-RP owns its roleplay services and gameplay rules. It does not derive from the package's DarkRP gamemode or reuse its RP systems.
- **Starting point:** a custom gamemode that derives from the package's generic `base` gamemode, so the project can replace or extend those generic features deliberately.
- **Existing FiveM project:** `fivem/union_fivem` is a design reference for Union's modular structure. FiveM-specific code and APIs are not part of this s&box project.

The Lua package is currently the planned engine bridge and Lua runtime. If Union-RP must also own the Lua runtime itself, that becomes a separate C# integration project and changes the scope substantially.

## UI decision

The first in-game UI will use the Lua UI API exposed by the selected runtime. s&box Razor panels use HTML-like markup and styles, but they are native s&box panels built with C#; they are not browser-rendered HTML. A separate HTML website or admin panel can be planned later if needed.

## First milestone

Create a loadable Union-RP gamemode shell and a small Union framework core. Then add systems one at a time, keeping sensitive game state server authoritative:

1. Framework bootstrap and module lifecycle.
2. Player session and character identity.
3. Jobs and permissions.
4. Wallet and transactions.
5. Initial HUD and menus.
6. Persistence after the first gameplay loop is clear.

The earlier dossier's PostgreSQL and 128-player launch target remain unvalidated proposals. They are not implemented or assumed by this starter. Validate the runtime APIs and measure server capacity before making either a launch requirement.

## Source layout

The current source is split across the child repositories listed below. The gamemode source is in `union-sbox-gamemode/lua/gamemodes/unionrp/`; framework and gameplay add-ons live in their own `lua/addons/<id>/` directories. The runtime's server installation keeps its active copy under its own `data/<org>/<game>/roleplay/lua/` directory.

## GitHub workflow

Each module below is an independent Git repository, referenced by this parent repository as a submodule. The parent gives Union-RP one global entry point, while each module can still be selected on GitHub and shared with an AI by itself. See [REPOSITORIES.md](REPOSITORIES.md) for the repository map and module contract.

## References

- [Roleplay for s&box: Lua framework and API](https://sboxroleplaydev.github.io/Documentation/)
- [Roleplay for s&box: adding a custom gamemode](https://sboxroleplaydev.github.io/Documentation/guides/server-owners.html)
- [s&box UI and Razor panels](https://sbox.game/dev/doc/ui/razor-panels/)
