---
name: app-repo
description: Create a new app repo from typescript-bootstrap with Copier, or update an app repo's harness with `mise run harness:update`. Use when asked to start a new app, program, service or project, or when a task starts in a repo that has .copier-answers.yml.
---

# App repos

Each app is its own GitHub repo, made from `typescript-bootstrap` with Copier.
The harness (rules, skills, checks, tool configs and CI) comes from
`typescript-bootstrap`. Copier merges its later changes into each app repo.

## Create an app repo

Run these steps from the `typescript-bootstrap` folder.

1. Ask the user for the repo name and whether the repo is private or
   public. These are business decisions.
2. Run `./bin/mise exec -- copier copy --vcs-ref HEAD
   gh:yburlabs/typescript-bootstrap ../<name>`.
3. In `../<name>`, set the title in `CLAUDE.md` to the repo name. Set both
   `name` values in `apps/api/wrangler.toml` to it too: a worker with the
   same name in the Cloudflare account would be overwritten.
4. Run `git init -b main`, `mise trust`, `./bin/mise install` and
   `mise run setup`.
5. Run `mise run check`. Fix every failure before you go on.
6. Commit everything with the message `Create <name> from typescript-bootstrap`.
7. Run `gh repo create yburlabs/<name> --private --source .`. Use
   `--public` if the user chose a public repo.
8. Run `git remote set-url origin
   https://github.com/yburlabs/<name>.git`. HTTPS uses the `gh` login, so
   the push needs no SSH key.
9. Run `git push -u origin main`. If the push fails, stop and fix it. The
   protection of `main` rejects a first push, so protect `main` only after
   this push.
10. Set the merge settings:
    `gh repo edit --enable-squash-merge --enable-merge-commit=false
    --enable-rebase-merge=false --delete-branch-on-merge`.
11. Create the label:
    `gh label create harness-approved --color D93F0B --description "The
    user approved the harness changes in this pull request"`.
12. Protect `main`:
    `gh api repos/yburlabs/<name>/rulesets --input .github/rulesets/main.json`.

Run each step as its own command, so that a failed step stops the steps
after it.

## Update the harness in an app repo

An app repo has `.copier-answers.yml`. Do not edit that file.

1. Before you start a task, make a branch from an up-to-date `main`.
2. Run `mise run harness:update`.
3. If it changed no files, delete the branch and start the task.
4. If it changed files, run `mise run check` and fix every failure.
5. Open a pull request titled `Update the harness from typescript-bootstrap`.
   Then start the task on a new branch.

If the task fails with conflict markers, fix each conflict by hand. Keep
the app's own changes and the new harness rule.

## Where a harness change goes

- If a harness change helps every app, make it in `typescript-bootstrap`. Then
  update the app repos.
- If a change is for one app only, make it in that app repo, such as
  a package in `PURE_NPM` in `.dependency-cruiser.cjs`.

## Apps that talk to each other

- Keep each app in its own repo. Do not merge apps into one repo: the
  user decided against a monorepo.
- Do not share packages between app repos.
- An app calls another app only through its HTTP API. Generate the client
  from the `specs/openapi.yaml` of that app.
