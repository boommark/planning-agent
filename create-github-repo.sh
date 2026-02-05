#!/bin/bash

set -e

echo "🚀 Creating GitHub Repository"
echo "=============================="
echo ""

# Load environment variables
if [ -f .env ]; then
    export $(cat .env | grep -v '^#' | xargs)
else
    echo "❌ .env file not found"
    echo "Please create .env file with your GitHub token"
    exit 1
fi

if [ -z "$GITHUB_TOKEN" ]; then
    echo "❌ GITHUB_TOKEN not set in .env file"
    exit 1
fi

REPO_NAME="planning-agent"
REPO_DESCRIPTION="AI-powered planning agent for GitHub project management and analysis"

echo "Creating repository: $REPO_NAME"
echo "Owner: $GITHUB_USERNAME"
echo ""

# Create repository using GitHub API
RESPONSE=$(curl -s -X POST \
  -H "Accept: application/vnd.github+json" \
  -H "Authorization: Bearer $GITHUB_TOKEN" \
  -H "X-GitHub-Api-Version: 2022-11-28" \
  https://api.github.com/user/repos \
  -d "{\"name\":\"$REPO_NAME\",\"description\":\"$REPO_DESCRIPTION\",\"private\":false,\"auto_init\":false}")

# Check if creation was successful
if echo "$RESPONSE" | grep -q '"full_name"'; then
    echo "✓ Repository created successfully!"
    REPO_URL=$(echo "$RESPONSE" | grep -o '"html_url": "[^"]*' | grep -o 'https://[^"]*')
    echo "  URL: $REPO_URL"
    echo ""

    # Push to GitHub
    echo "Pushing code to GitHub..."
    git push -u origin main

    if [ $? -eq 0 ]; then
        echo ""
        echo "🎉 Success! Your repository is live at:"
        echo "   $REPO_URL"
        echo ""
    else
        echo "❌ Push failed"
        exit 1
    fi
else
    ERROR_MESSAGE=$(echo "$RESPONSE" | grep -o '"message": "[^"]*' | cut -d'"' -f4)

    if echo "$ERROR_MESSAGE" | grep -q "already exists"; then
        echo "⚠️  Repository already exists"
        echo "Attempting to push..."
        git push -u origin main

        if [ $? -eq 0 ]; then
            echo ""
            echo "✓ Pushed to existing repository"
            echo "   https://github.com/$GITHUB_USERNAME/$REPO_NAME"
        fi
    else
        echo "❌ Failed to create repository"
        echo "Error: $ERROR_MESSAGE"
        exit 1
    fi
fi
