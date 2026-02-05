#!/bin/bash

echo "🚀 Planning Agent - Quick Start"
echo "================================"
echo ""

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js 18+ first."
    exit 1
fi

echo "✓ Node.js found: $(node --version)"
echo ""

# Check if we're in the planning-agent directory
if [ ! -f "package.json" ]; then
    echo "❌ Please run this script from the planning-agent directory"
    exit 1
fi

# Install dependencies
echo "📦 Installing dependencies..."
npm install

if [ $? -ne 0 ]; then
    echo "❌ Failed to install dependencies"
    exit 1
fi

echo "✓ Dependencies installed"
echo ""

# Make executable
chmod +x src/index.js

# Ask if user wants to link globally
echo "Would you like to make 'planning-agent' available globally? (y/n)"
read -r response

if [[ "$response" =~ ^([yY][eE][sS]|[yY])$ ]]; then
    npm link
    echo "✓ Planning agent is now available globally!"
    echo ""
    echo "You can now run: planning-agent <command>"
else
    echo "You can run the agent with: node src/index.js <command>"
fi

echo ""
echo "🎉 Setup complete!"
echo ""
echo "Quick commands to try:"
echo "  planning-agent scan          # Scan all GitHub projects"
echo "  planning-agent recommend     # Get recommendations"
echo "  planning-agent interactive   # Start interactive mode"
echo ""
echo "📚 See SETUP.md for detailed usage guide"
