# Triangle Agency — Agency Online (`A.R.C.` Dossier & GM Console)

Self-hosted Progressive Web App (PWA) with multi-user accounts, multiple character sheets per player, GM campaign grouping, live character change logs, GM sheet mirroring, and official US Letter multi-page PDF printing.

## Quick Start on Your Home Machine (Standalone `docker-compose.yml`)

Create a `docker-compose.yml` file on your server pulling from GitHub Container Registry (`ghcr.io/eleyon17/agency-online:latest`):

```yaml
services:
  triangle-agency:
    image: ghcr.io/eleyon17/agency-online:latest
    container_name: agency-online
    restart: unless-stopped
    ports:
      - "8776:8080"
    environment:
      TA_DB_PATH: "/data/triangle_agency.db"
      # Set TA_SECURE_COOKIE: "true" if hosting behind HTTPS
      TA_SECURE_COOKIE: "false"
    volumes:
      - triangle_agency_data:/data

volumes:
  triangle_agency_data:
```

Or build directly from this GitHub repository:

```yaml
services:
  triangle-agency:
    build: https://github.com/Eleyon17/Agency-Online.git#main
    container_name: agency-online
    restart: unless-stopped
    ports:
      - "8776:8080"
    environment:
      TA_DB_PATH: "/data/triangle_agency.db"
      TA_SECURE_COOKIE: "false"
    volumes:
      - triangle_agency_data:/data

volumes:
  triangle_agency_data:
```

Then start it:

```bash
docker compose up -d
```

Access the app at **http://<your-server-ip>:8776** (or via HTTPS reverse proxy / Cloudflare Tunnel / Tailscale Serve for mobile PWA installation).

SQLite database storage is persisted in the named Docker volume `triangle_agency_data` at `/data/triangle_agency.db`.

## Running Locally Without Docker

Requires Python 3.10+ (zero external pip dependencies):

```bash
PORT=8776 python server.py
```

## Mobile PWA Installation
- **Android (Chrome/Edge):** Open the site menu (`⋮`) and tap **Install app** (or tap **Install App (PWA)** inside the drawer).
- **iOS (Safari):** Tap **Share** -> **Add to Home Screen**.
- Note: Mobile browsers require **HTTPS** (or `localhost`) for Service Workers and standalone PWA installation. Once behind HTTPS, set `TA_SECURE_COOKIE: "true"`.
