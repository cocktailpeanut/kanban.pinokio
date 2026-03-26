module.exports = {
  run: [
    {
      method: "shell.run",
      params: {
        path: "app",
        message: [
          "npm install kanban@latest --no-save --package-lock=false"
        ]
      }
    }
  ]
}
