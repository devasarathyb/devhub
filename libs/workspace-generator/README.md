# DevHub workspace creator

This package creates an Nx workspace using the preset from
`mern-app-plugin`. The preset adds the plugin as a workspace dependency,
so the app-generation command is available immediately.

```powershell
pnpm create devhub-workspace my-workspace
cd my-workspace
pnpm nx g mern-app-plugin:application my-app --type=fullstack
```

Choose `frontend`, `backend`, or `fullstack`:

```powershell
pnpm nx g mern-app-plugin:application my-app --type=frontend
pnpm nx g mern-app-plugin:application my-api --type=backend
pnpm nx g mern-app-plugin:application my-product --type=fullstack
```
