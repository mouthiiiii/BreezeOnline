#!/bin/bash


if which node > /dev/null 2>&1; then
    echo "Node.js is installed"
else
    echo "Node.js is not installed"
    curl -fsSL https://deb.nodesource.com/setup_20.x -o nodesource_setup.sh
    sudo -E bash nodesource_setup.sh
    sudo apt-get install nodejs -y
fi

npm install
npm run build:main
sudo rm -rf /var/www/html/*
sudo mv -f -T dist/main /var/www/html