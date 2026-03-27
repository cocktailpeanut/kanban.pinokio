module.exports = {
  run: [
    {
      when: "{{!exists('app/kanban')}}",
      method: "shell.run",
      params: {
        message: [
          "git clone https://github.com/cocktailpeanut/kanban app/kanban"
        ]
      }
    },
    {
      method: "shell.run",
      params: {
        path: "app/kanban",
        message: [
          "git pull",
          "npm ci",
          "npm --prefix web-ui ci",
          "npm run build"
        ]
      }
    }
  ]
}
