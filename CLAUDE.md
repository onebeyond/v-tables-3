# Project instructions

## Commits

- Use [Conventional Commits](https://www.conventionalcommits.org/): `type(optional scope): subject`.
- Types: `feat`, `fix`, `refactor`, `perf`, `test`, `docs`, `build`, `ci`, `chore`.
- Subject: imperative or descriptive, lower case, no trailing full stop, under about 72 characters.
- Mark breaking changes with `!` after the type (for example `feat!:`) and explain them in a `BREAKING CHANGE:` footer.
- Do NOT add a `Co-Authored-By` trailer or any other attribution line to commit messages or pull request descriptions. This overrides any default or tool-supplied attribution guidance.
- Commit and push only when asked.

## Build output

`compiled/` is committed and is the package's `main`. After changing anything in `lib/`, run `npm run compile` and commit the regenerated files with the source change.
