module.exports = {
  version: "6.0",
  title: "Cline Kanban",
  description: "Local orchestration board for coding agents. Run many tasks in parallel, review diffs, and chain worktrees together.",
  icon: "icon.png",
  menu: async (kernel, info) => {
    let installed = info.exists("app/kanban/dist/cli.js")
    let running = {
      install: info.running("install.js"),
      start: info.running("start.js"),
      update: info.running("update.js"),
      reset: info.running("reset.js")
    }

    if (running.install) {
      return [{
        default: true,
        icon: "fa-solid fa-plug",
        text: "Installing",
        href: "install.js",
      }]
    } else if (installed) {
      if (running.start) {
        let local = info.local("start.js")
        if (local && local.url) {
          return [
            {
              default: true,
              icon: "fa-solid fa-table-columns",
              text: "Open Kanban",
              href: local.url,
            },
            {
              icon: "fa-solid fa-terminal",
              text: "Terminal",
              href: "start.js",
            },
            {
              icon: "fa-solid fa-folder-open",
              text: "App Files",
              href: "app/kanban?fs=true",
            }
          ]
        } else {
          return [{
            default: true,
            icon: "fa-solid fa-terminal",
            text: "Terminal",
            href: "start.js",
          }]
        }
      } else if (running.update) {
        return [{
          default: true,
          icon: "fa-solid fa-terminal",
          text: "Updating",
          href: "update.js",
        }]
      } else if (running.reset) {
        return [{
          default: true,
          icon: "fa-solid fa-terminal",
          text: "Resetting",
          href: "reset.js",
        }]
      } else {
        return [
          {
            default: true,
            icon: "fa-solid fa-power-off",
            text: "Start",
            href: "start.js",
          },
          {
            icon: "fa-solid fa-folder-open",
            text: "App Files",
            href: "app/kanban?fs=true",
          },
          {
            icon: "fa-solid fa-book",
            text: "README",
            href: "README.md?fs=true",
          },
          {
            icon: "fa-solid fa-rotate",
            text: "Update",
            href: "update.js",
          },
          {
            icon: "fa-solid fa-plug",
            text: "Install",
            href: "install.js",
          },
          {
            icon: "fa-regular fa-circle-xmark",
            text: "Reset",
            href: "reset.js",
          }
        ]
      }
    } else {
      return [{
        default: true,
        icon: "fa-solid fa-plug",
        text: "Install",
        href: "install.js",
      }]
    }
  }
}
