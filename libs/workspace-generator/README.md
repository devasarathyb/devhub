# DevHub workspace creator

This package creates an Nx workspace using the preset from
`@devhub/mern-plugin`. The preset adds the plugin as a workspace dependency,
so the app-generation command is available immediately.

```powershell
pnpm create devhub-workspace my-workspace
cd my-workspace
pnpm nx g @devhub/mern-plugin:application my-app --type=fullstack
```

Choose `frontend`, `backend`, or `fullstack`:

```powershell
pnpm nx g @devhub/mern-plugin:application my-app --type=frontend
pnpm nx g @devhub/mern-plugin:application my-api --type=backend
pnpm nx g @devhub/mern-plugin:application my-product --type=fullstack
```
