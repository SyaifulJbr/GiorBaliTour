#!/bin/bash

# Script to download images for GiorBaliTour
# This script creates the necessary directories and downloads images from the server

echo "🚀 Starting image download process..."

# Create directories
echo "📁 Creating directories..."
mkdir -p public/images/hero
mkdir -p public/images/about
mkdir -p public/images/cars

echo "✅ Directories created successfully!"

# Hero Images
echo "📸 Downloading hero images..."
curl -s -o public/images/hero/barong-statue.jpg "https://www.giorbalitour.com/images/hero/barong-statue.jpg" && echo "✓ barong-statue.jpg"
curl -s -o public/images/hero/kedonganan-sunset.jpg "https://www.giorbalitour.com/images/hero/kedonganan-sunset.jpg" && echo "✓ kedonganan-sunset.jpg"
curl -s -o public/images/hero/nusa-penida-beach.jpg "https://www.giorbalitour.com/images/hero/nusa-penida-beach.jpg" && echo "✓ nusa-penida-beach.jpg"

# About Images
echo "📸 Downloading about images..."
curl -s -o public/images/about/bali-island.jpg "https://www.giorbalitour.com/images/about/bali-island.jpg" && echo "✓ bali-island.jpg"
curl -s -o public/images/about/bali-nature.jpg "https://www.giorbalitour.com/images/about/bali-nature.jpg" && echo "✓ bali-nature.jpg"
curl -s -o public/images/about/bali-tari-kecak.jpg "https://www.giorbalitour.com/images/about/bali-tari-kecak.jpg" && echo "✓ bali-tari-kecak.jpg"

# Car Images
echo "📸 Downloading car images..."
curl -s -o public/images/cars/all-new-avanza.png "https://www.giorbalitour.com/images/cars/all-new-avanza.png" && echo "✓ all-new-avanza.png"
curl -s -o public/images/cars/avanza.png "https://www.giorbalitour.com/images/cars/avanza.png" && echo "✓ avanza.png"
curl -s -o public/images/cars/hiace-commuter.png "https://www.giorbalitour.com/images/cars/hiace-commuter.png" && echo "✓ hiace-commuter.png"
curl -s -o public/images/cars/hiace-premio.png "https://www.giorbalitour.com/images/cars/hiace-premio.png" && echo "✓ hiace-premio.png"
curl -s -o public/images/cars/innova-reborn.webp "https://www.giorbalitour.com/images/cars/innova-reborn.webp" && echo "✓ innova-reborn.webp"
curl -s -o public/images/cars/toyota-alphard.png.webp "https://www.giorbalitour.com/images/cars/toyota-alphard.png.webp" && echo "✓ toyota-alphard.png.webp"
curl -s -o public/images/cars/toyota-vellfire.png "https://www.giorbalitour.com/images/cars/toyota-vellfire.png" && echo "✓ toyota-vellfire.png"
curl -s -o public/images/cars/xpander.png "https://www.giorbalitour.com/images/cars/xpander.png" && echo "✓ xpander.png"

echo ""
echo "✅ All images downloaded successfully!"
echo "📁 Images are now available in public/images/"
