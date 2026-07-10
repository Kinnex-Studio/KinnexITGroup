# Kinnex IT Group - Deployment Guide

## Prerequisites

- Ubuntu 22.04+ VM with sudo access
- GitHub Actions self-hosted runner installed and connected
- Domain DNS pointing to your VM's public IP (optional)

## Quick Start

### 1. Clone the repository on your VM

```bash
git clone https://github.com/Kinnex-Studio/KinnexITGroup.git
cd KinnexITGroup
```

### 2. Run the setup script (one-time)

```bash
chmod +x deployment/setup-vm.sh
./deployment/setup-vm.sh
```

This will:
- Install Node.js 22 and pnpm
- Create `/opt/kinnex-it-group` deployment directory
- Install the `kinnex-web` systemd service
- Optionally install Nginx reverse proxy with SSL

### 3. First manual deployment

```bash
pnpm install
pnpm build
sudo rsync -av dist/ /opt/kinnex-it-group/dist/
sudo rsync -av node_modules/ /opt/kinnex-it-group/node_modules/
sudo cp package.json /opt/kinnex-it-group/
sudo systemctl start kinnex-web
```

### 4. Verify

```bash
curl http://localhost:3000
sudo systemctl status kinnex-web
```

## Auto-Deployment (GitHub Actions)

Once the self-hosted runner is connected, every push to `main` will:
1. Checkout the latest code
2. Install dependencies
3. Build the project
4. Deploy to `/opt/kinnex-it-group`
5. Restart the `kinnex-web` service

## Service Management

```bash
# Start the website
sudo systemctl start kinnex-web

# Stop the website
sudo systemctl stop kinnex-web

# Restart the website
sudo systemctl restart kinnex-web

# Check status
sudo systemctl status kinnex-web

# View logs
sudo journalctl -u kinnex-web -f
```

## Architecture

```
Internet → Nginx (port 80/443) → Node.js (port 3000) → Static React App
```

- **Nginx** handles SSL termination, static asset caching, and reverse proxy
- **Node.js** serves the built React application
- **systemd** manages the Node.js process (auto-restart on failure)

## DNS Configuration

Point these records to your VM's public IP:

| Type | Name | Value |
|------|------|-------|
| A | kinnexitgroup.com.au | YOUR_VM_IP |
| A | www.kinnexitgroup.com.au | YOUR_VM_IP |

## Troubleshooting

**Site not loading:**
```bash
sudo systemctl status kinnex-web
sudo journalctl -u kinnex-web --since "5 minutes ago"
```

**Runner not picking up jobs:**
```bash
cd ~/actions-runner
./run.sh  # or check: sudo systemctl status actions.runner.*
```

**Port 3000 already in use:**
```bash
sudo lsof -i :3000
sudo kill -9 <PID>
sudo systemctl restart kinnex-web
```

