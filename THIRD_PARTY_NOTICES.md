# Third-Party Notices

This register records third-party software and media used or distributed with
Game of Mboa. Third-party components retain their upstream licenses and notices.

This file is maintained as a release-control record. It is not a substitute for
the license notice, source package, or package metadata supplied by a dependency
owner.

## Dependency notice process

Before a release, generate or reconcile a complete dependency inventory from
the package-lock or workspace lockfile. The release owner must confirm:

- Direct and transitive packages are included.
- Package licenses match upstream package metadata.
- Attribution and source availability requirements are satisfied.
- Assets have separate provenance and notices.
- Known license conflicts are resolved or recorded as approved exceptions.

The exact dependency set is defined by the repository lockfile and package
manifests. Third-party license texts must be retained from the upstream package
or supplied with distributions when the upstream license requires it.

## Primary runtime and build technologies

The project currently declares the following upstream technologies. This list
is a reference, not a license grant or a replacement for upstream notices:

| Technology | Repository role | License review required |
|---|---|---|
| Colyseus | Multiplayer server and client | Yes |
| DiceBear | Avatar generation integration | Yes |
| MapLibre GL JS | Map rendering | Yes |
| OpenStreetMap | Map data | Yes |
| Phaser | Browser game engine | Yes |
| PostgreSQL | Database | Yes |
| React | User interface | Yes |
| Supabase | Authentication and database services | Yes |
| Tailwind CSS | Styling | Yes |
| Vite | Frontend build tooling | Yes |
| Turborepo | Monorepo task orchestration | Yes |
| TypeScript | Language and type tooling | Yes |

Dependency licenses and attribution obligations must be reviewed again whenever
versions or providers change.

## Redistributed assets

No third-party redistributable art, sound, font, or map asset may be committed
until it has a documented source and license. Add its name, source, author,
license, modification status, and required notices below.

### Asset register

| Asset | Source | Author or owner | License | Modifications | Notice |
|---|---|---|---|---|---|
| None recorded | — | — | — | — | — |
