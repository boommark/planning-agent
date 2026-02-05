#!/bin/bash

echo "🔗 Planning Agent - GitHub Setup"
echo "================================="
echo ""

# Get GitHub username
echo "Enter your GitHub username:"
read -r github_username

if [ -z "$github_username" ]; then
    echo "❌ GitHub username is required"
    exit 1
fi

repo_name="planning-agent"

echo ""
echo "Repository details:"
echo "  Name: $repo_name"
echo "  Owner: $github_username"
echo "  URL: https://github.com/$github_username/$repo_name"
echo ""

# Check if remote already exists
if git remote get-url origin &> /dev/null; then
    echo "⚠️  Remote 'origin' already exists:"
    git remote get-url origin
    echo ""
    echo "Would you like to replace it? (y/n)"
    read -r response

    if [[ "$response" =~ ^([yY][eE][sS]|[yY])$ ]]; then
        git remote remove origin
        echo "✓ Removed existing remote"
    else
        echo "Keeping existing remote"
        exit 0
    fi
fi

# Add remote (SSH by default)
git_url="git@github.com:$github_username/$repo_name.git"
echo "Adding remote: $git_url"
git remote add origin "$git_url"

echo "✓ Remote added successfully"
echo ""

echo "📝 Next steps:"
echo ""
echo "1. Create the repository on GitHub:"
echo "   Open: https://github.com/new"
echo "   - Repository name: $repo_name"
echo "   - Description: AI-powered planning agent for GitHub project management"
echo "   - Make it Public or Private (your choice)"
echo "   - Do NOT initialize with README, .gitignore, or license"
echo ""
echo "2. Push your code:"
echo "   git push -u origin main"
echo ""
echo "3. Start using the planning agent:"
echo "   planning-agent scan"
echo ""

echo "💡 Tip: If you prefer HTTPS instead of SSH, run:"
echo "   git remote set-url origin https://github.com/$github_username/$repo_name.git"
echo ""
