module.exports = {
  run: [
    {
      method: "fs.rm",
      params: {
        path: "app/kanban"
      }
    },
    {
      method: "fs.rm",
      params: {
        path: "app/node_modules"
      }
    },
    {
      method: "fs.rm",
      params: {
        path: "app/package-lock.json"
      }
    }
  ]
}
