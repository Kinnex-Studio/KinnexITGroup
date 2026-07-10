#!/bin/bash
# ============================================
# Kinnex IT Group - VM Setup Script
# Run this ONCE on your local VM to configure
# the deployment environment.
# ============================================

set -e

echo "🔧 Setting up Kinnex IT Group deployment environment..."

# Update system
sudo apt update && sudo apt upgrade -y

# Install Node.js 22
curl -fsSL https://deb.nodesource.com/setup_22.x | sudo -E bash -
sudo apt install -y nodejs

# Install pnpm
sudo npm install -g pnpm@10

# Create deployment directory
sudo mkdir -p /opt/kinnex-it-group
sudo chown www-data:www-data /opt/kinnex-it-group

# Install systemd service
sudo cp deployment/kinnex-web.service /etc/systemd/system/
sudo systemctl daemon-reload
sudo systemctl enable kinnex-web

echo "✅ Systemd service installed and enabled"

# Install Nginx as reverse proxy (optional but recommended)
read -p "Install Nginx reverse proxy? (y/n): " install_nginx
if [ "$install_nginx" = "y" ]; then
    sudo apt install -y nginx
    
    sudo tee /etc/nginx/sites-available/kinnex-it-group > /dev/null <<'NGINX'
server {
    listen 80;
    server_name kinnexitgroup.com.au www.kinnexitgroup.com.au;

    location / {
        proxy_pass http://127.0.0.1:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_cache_bypass $http_upgrade;
    }

    # Static asset caching
    location ~* \.(js|css|png|jpg|jpeg|gif|ico|svg|woff|woff2)$ {
        proxy_pass http://127.0.0.1:3000;
        expires 30d;
        add_header Cache-Control "public, immutable";
    }
}
NGINX

    sudo ln -sf /etc/nginx/sites-available/kinnex-it-group /etc/nginx/sites-enabled/
    sudo rm -f /etc/nginx/sites-enabled/default
    sudo nginx -t && sudo systemctl restart nginx
    echo "✅ Nginx reverse proxy configured"
    
    # SSL with Certbot (optional)
    read -p "Install SSL certificate with Certbot? (y/n): " install_ssl
    if [ "$install_ssl" = "y" ]; then
        sudo apt install -y certbot python3-certbot-nginx
        sudo certbot --nginx -d kinnexitgroup.com.au -d www.kinnexitgroup.com.au
        echo "✅ SSL certificate installed"
    fi
fi

echo ""
echo "============================================"
echo "✅ Setup complete!"
echo ""
echo "Next steps:"
echo "1. Ensure your GitHub Actions self-hosted runner is running"
echo "2. Push to 'main' branch to trigger auto-deployment"
echo "3. Or manually: cd /opt/kinnex-it-group && sudo systemctl start kinnex-web"
echo "4. Site will be available at http://your-vm-ip:3000"
echo "   (or http://kinnexitgroup.com.au if Nginx + DNS configured)"
echo "============================================"
