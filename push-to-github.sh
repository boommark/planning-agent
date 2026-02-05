#!/bin/bash

echo "🚀 Planning Agent - Push to GitHub"
echo "===================================="
echo ""

REPO_NAME="planning-agent"
GITHUB_USER="boommark"
REPO_URL="git@github.com:${GITHUB_USER}/${REPO_NAME}.git"

# Check if we're in the right directory
if [ ! -f "package.json" ]; then
    echo "❌ Please run this script from the planning-agent directory"
    exit 1
fi

echo "Repository Details:"
echo "  Name: $REPO_NAME"
echo "  Owner: $GITHUB_USER"
echo "  Remote: $REPO_URL"
echo ""

# Check if remote exists
if git remote get-url origin &> /dev/null; then
    echo "✓ Remote 'origin' is already configured"
    git remote -v
else
    echo "⚠️  Remote 'origin' not found, adding it..."
    git remote add origin "$REPO_URL"
    echo "✓ Remote added"
fi

echo ""
echo "Checking if repository exists on GitHub..."

# Try to check if repo exists
if git ls-remote "$REPO_URL" &> /dev/null 2>&1; then
    echo "✓ Repository exists on GitHub!"
    echo ""
    echo "Pushing to GitHub..."
    git push -u origin main

    if [ $? -eq 0 ]; then
        echo ""
        echo "🎉 Success! Your repository is live at:"
        echo "   https://github.com/${GITHUB_USER}/${REPO_NAME}"
        echo ""
    else
        echo "❌ Push failed. Please check your SSH keys and permissions."
        exit 1
    fi
else
    echo "⚠️  Repository doesn't exist yet on GitHub"
    echo ""
    echo "📝 Please create it manually:"
    echo ""
    echo "1. Open: https://github.com/new"
    echo "2. Repository name: $REPO_NAME"
    echo "3. Description: AI-powered planning agent for GitHub project management and analysis"
    echo "4. Choose Public or Private"
    echo "5. Do NOT initialize with README, .gitignore, or license"
    echo "6. Click 'Create repository'"
    echo ""
    echo "Once created, run this script again or use:"
    echo "   git push -u origin main"
    echo ""

    # Ask if they want to open the URL
    if command -v xdg-open &> /dev/null; then
        echo "Would you like to open GitHub in your browser? (y/n)"
        read -r response
        if [[ "$response" =~ ^([yY][eE][sS]|[yY])$ ]]; then
            xdg-open "https://github.com/new" &
        fi
    fi
fi
