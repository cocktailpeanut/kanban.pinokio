# Cline Kanban Pinokio Launcher

This launcher installs and runs a fork of [Cline Kanban](https://github.com/cline/kanban) from [cocktailpeanut/kanban](https://github.com/cocktailpeanut/kanban). It starts a local web server inside your current Pinokio project so you can run many tasks in parallel, review diffs, and chain worktrees together from a browser UI.

## What it does

- Clones [`cocktailpeanut/kanban`](https://github.com/cocktailpeanut/kanban) into `app/kanban`
- Builds the cloned repo locally with `npm install`, `npm --prefix web-ui install`, and `npm run build`
- Starts Kanban on `127.0.0.1` with `--port auto` to avoid port collisions
- Captures the running local URL and exposes it in the Pinokio sidebar
- Provides install, start, update, and reset scripts

## How to use it

1. Run `Install`.
2. Open a git repository in Pinokio.
3. Run `Start`.
4. Open the `Open Kanban` menu item once the local URL appears.

Kanban expects to run from the root of a git repository. If you start it from a non-git folder, the app will prompt you to add or initialize a project.

## Scripts

- `install.js`: clones `cocktailpeanut/kanban` into `app/kanban`, installs dependencies, and builds `dist/`
- `start.js`: launches `node dist/cli.js --no-open --port auto` from `app/kanban`
- `update.js`: pulls the cloned repo and rebuilds it locally
- `reset.js`: removes `app/kanban`, `app/node_modules`, and `app/package-lock.json`

## Runtime details

- Git source: `https://github.com/cocktailpeanut/kanban`
- Default host: `127.0.0.1`
- Default port: `3484`
- Launcher behavior: passes `--port auto` and `--no-open`
- Update behavior: runs `git pull`, reinstalls dependencies, and rebuilds the cloned repo

Running `Update` pulls the latest state of the fork and rebuilds it locally. If you later run `Reset` and `Install`, the launcher reclones the fork into `app/kanban`.

The published Kanban CLI prints a startup line like:

```text
Cline Kanban running at http://127.0.0.1:3484
```

This launcher captures that URL and uses it for the `Open Kanban` button.

## API

Kanban exposes a local HTTP API at `http://127.0.0.1:<port>/api/trpc/...`.

Useful endpoints:

- `GET /api/trpc/projects.list`
- `POST /api/trpc/projects.add`
- `GET /api/trpc/workspace.getState`

`workspace.*` and `runtime.*` endpoints require a workspace scope header:

```text
x-kanban-workspace-id: <workspace-id>
```

### JavaScript

```javascript
const base = "http://127.0.0.1:3484";

const projects = await fetch(`${base}/api/trpc/projects.list`).then((r) => r.json());
const workspaceId = projects.result?.data?.json?.currentProjectId;

const added = await fetch(`${base}/api/trpc/projects.add`, {
  method: "POST",
  headers: { "content-type": "application/json" },
  body: JSON.stringify({ path: ".", initializeGit: true })
}).then((r) => r.json());

const state = await fetch(`${base}/api/trpc/workspace.getState`, {
  headers: { "x-kanban-workspace-id": workspaceId }
}).then((r) => r.json());

console.log({ projects, added, state });
```

### Python

```python
import requests

base = "http://127.0.0.1:3484"

projects = requests.get(f"{base}/api/trpc/projects.list").json()
workspace_id = projects.get("result", {}).get("data", {}).get("json", {}).get("currentProjectId")

added = requests.post(
    f"{base}/api/trpc/projects.add",
    json={"path": ".", "initializeGit": True},
).json()

state = requests.get(
    f"{base}/api/trpc/workspace.getState",
    headers={"x-kanban-workspace-id": workspace_id},
).json()

print({"projects": projects, "added": added, "state": state})
```

### Curl

```bash
curl -sS http://127.0.0.1:3484/api/trpc/projects.list

curl -sS \
  -X POST \
  -H 'Content-Type: application/json' \
  -d '{"path":".","initializeGit":true}' \
  http://127.0.0.1:3484/api/trpc/projects.add

curl -sS \
  -H 'x-kanban-workspace-id: YOUR_WORKSPACE_ID' \
  http://127.0.0.1:3484/api/trpc/workspace.getState
```

## Sources

- Tweet: https://x.com/cline/status/2037182739695493399?s=20
- Package: https://www.npmjs.com/package/kanban
- Repository: https://github.com/cline/kanban
