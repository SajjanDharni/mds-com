# Manjeet Drafting Solutions

```sh
npm install
npm run dev     # local preview
npm run build   # output in dist/
```

## Deploy

Install the Hostinger CLI once (PowerShell), then open a new terminal and sign in:

```powershell
irm https://github.com/hostinger/api-cli/releases/latest/download/install.ps1 | iex
hostinger auth login
```

Check that `.env` has `VITE_WEB3FORMS_KEY` (see `.env.example`), then:

```sh
npm run build
hostinger up ./dist --domain manjeetdraftingsolutions.com --dry-run   # preview, changes nothing
hostinger up ./dist --domain manjeetdraftingsolutions.com             # replaces all files on the live site
```

See [agent.md](agent.md) for everything else.
