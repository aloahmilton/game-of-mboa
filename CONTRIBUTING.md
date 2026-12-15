# Contributing to Game of Mboa

Thank you for helping build Game of Mboa. Contributions include code,
documentation, artwork, configuration, tests, and issue reports.

## Before contributing

1. Read the [licensing policy](docs/licensing.md).
2. Search existing issues and pull requests before opening work.
3. For larger features or legal/brand-sensitive changes, open an issue first.
4. Keep changes focused and document public behavior or configuration changes.

## Source and documentation changes

- Follow the existing TypeScript, React, and Vite conventions.
- Run the smallest relevant build or lint check before opening a pull request.
- Add or update tests for behavior changes where a test suite exists.
- Do not commit secrets, private keys, credentials, production data, or `.env`
  files.
- Use SPDX-compatible license identifiers for new first-party source files where
  headers are required by project tooling.

## Third-party assets and dependencies

Do not add dependencies or assets with unknown provenance.

For each new dependency or redistributable asset, provide:

- Name and exact version or source URL
- SPDX license identifier or link to the upstream license
- Attribution requirements
- Source or modification notes, if applicable
- A third-party notice entry where required

Update `THIRD_PARTY_NOTICES.md` before merging additions that impose
attribution, source, or notice obligations.

## License grant

Unless a signed separate agreement says otherwise, contributions are made under
the MIT License and you certify that:

- You wrote the contribution or have the right to submit it.
- It is not subject to a conflicting license or confidentiality obligation.
- You have permission from your employer or customer where required.

## Pull request checklist

- [ ] Scope is focused and documented.
- [ ] Existing behavior is preserved unless the change is intentional.
- [ ] Relevant checks pass.
- [ ] Dependency or asset licenses are documented.
- [ ] New environment variables are added to `.env.example` and documented.
- [ ] Secret and credential review is complete.
