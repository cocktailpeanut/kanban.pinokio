module.exports = {
  run: [
    {
      when: "{{!exists('app/kanban')}}",
      method: "shell.run",
      params: {
        path: "app",
        message: [
          "git clone https://github.com/cline/kanban"
        ]
      }
    },
    {
      method: "shell.run",
      params: {
        path: "app/kanban",
        message: [
          "npm ci",
          "npm --prefix web-ui ci",
          "npm run build"
        ]
      }
    }
  ]
}
