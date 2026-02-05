# Setting Up Planning Agent on GitHub

This guide will help you push the Planning Agent to GitHub and enable sync features for all your projects.

## Step 1: Create GitHub Repository

1. **Go to GitHub** and log in
2. **Create a new repository**: https://github.com/new
3. **Configure the repository**:
   - Repository name: `planning-agent`
   - Description: `AI-powered planning agent for GitHub project management and analysis`
   - Visibility: Public or Private (your choice)
   - **Important**: Do NOT initialize with README, .gitignore, or license (we already have these)

## Step 2: Connect Local Repository to GitHub

### Option A: Using the Helper Script (Recommended)

```bash
cd /home/coder/github-repos/planning-agent
./setup-github.sh
```

Follow the prompts and enter your GitHub username. The script will:
- Configure the remote URL
- Display next steps
- Provide the push command

### Option B: Manual Setup

Choose SSH (recommended) or HTTPS:

#### Using SSH (Recommended)
```bash
cd /home/coder/github-repos/planning-agent
git remote add origin git@github.com:YOUR_USERNAME/planning-agent.git
git push -u origin main
```

#### Using HTTPS
```bash
cd /home/coder/github-repos/planning-agent
git remote add origin https://github.com/YOUR_USERNAME/planning-agent.git
git push -u origin main
```

## Step 3: Verify the Push

After pushing, visit your repository:
```
https://github.com/YOUR_USERNAME/planning-agent
```

You should see:
- All project files
- README.md displayed
- 3 commits
- All documentation files (SETUP.md, EXAMPLES.md, etc.)

## Step 4: Enable GitHub Sync for Your Other Projects

Now that the planning agent is set up, you can use it to manage your other projects!

### Verify Your Projects Have Remotes

```bash
# Check pmmsherpa
cd /home/coder/github-repos/pmmsherpa
git remote -v
# Should show: git@github.com:boommark/pmmsherpa.git

# Check Amplify-Aol
cd /home/coder/github-repos/Amplify-Aol
git remote -v
# Should show: git@github.com:boommark/Amplify-Aol.git

# Check pma-content
cd /home/coder/github-repos/pma-content
git remote -v
# Should show: git@github.com:boommark/pma-content.git

# Check hostinger-management
cd /home/coder/github-repos/hostinger-management
git remote -v
# Should show: git@github.com:boommark/hostinger-management.git
```

### Test GitHub Sync

```bash
cd /home/coder/github-repos

# Sync all projects (dry run - see what would happen)
planning-agent scan

# Actually sync all projects
planning-agent sync:all --auto
```

## Step 5: Start Using the Planning Agent

### Daily Workflow

```bash
# Morning: Check all projects
planning-agent scan

# Add resources as you work
planning-agent resource:add

# Evening: Sync everything
planning-agent sync:all --auto
```

### Weekly Review

```bash
# Get recommendations for improvements
planning-agent recommend

# Review project ideas
# (shown at the end of recommend output)
```

### Create New Projects

```bash
# Interactive project creation
planning-agent create

# It will:
# 1. Ask for project details
# 2. Generate from template
# 3. Initialize Git
# 4. Set up GitHub remote
# 5. Show you how to push
```

## Troubleshooting

### Issue: Permission denied (publickey)

If you get this error when pushing, you need to set up SSH keys:

```bash
# Generate SSH key (if you don't have one)
ssh-keygen -t ed25519 -C "your_email@example.com"

# Add to ssh-agent
eval "$(ssh-agent -s)"
ssh-add ~/.ssh/id_ed25519

# Copy public key
cat ~/.ssh/id_ed25519.pub

# Then add it to GitHub:
# 1. Go to https://github.com/settings/keys
# 2. Click "New SSH key"
# 3. Paste your public key
```

### Issue: Remote already exists

```bash
# Check existing remote
git remote -v

# Remove old remote
git remote remove origin

# Add new remote
git remote add origin git@github.com:YOUR_USERNAME/planning-agent.git
```

### Issue: Rejected push (non-fast-forward)

```bash
# Pull first, then push
git pull origin main --rebase
git push -u origin main
```

## Using HTTPS Instead of SSH

If you prefer HTTPS over SSH:

```bash
# Set remote to HTTPS
git remote set-url origin https://github.com/YOUR_USERNAME/planning-agent.git

# When pushing, you'll be prompted for credentials
# Consider using a Personal Access Token (PAT)
```

**Creating a Personal Access Token**:
1. Go to https://github.com/settings/tokens
2. Click "Generate new token (classic)"
3. Select scopes: `repo` (full control)
4. Generate and save the token
5. Use it as your password when pushing

## GitHub Features to Enable

### 1. Dependabot

Enable automated dependency updates:
1. Go to repository Settings → Security & analysis
2. Enable "Dependabot alerts"
3. Enable "Dependabot security updates"

### 2. GitHub Actions

Add a workflow to auto-test the planning agent:

```yaml
# .github/workflows/test.yml
name: Test Planning Agent

on: [push, pull_request]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: '18'
      - run: npm install
      - run: node src/index.js --help
```

### 3. Repository Topics

Add topics to make your project discoverable:
- `planning`
- `github`
- `project-management`
- `cli`
- `nodejs`
- `automation`

## Next Steps

Once everything is set up on GitHub:

1. **Star your own repository** (to easily find it later)
2. **Add a repository description** in GitHub settings
3. **Enable Discussions** (if you want to collect ideas)
4. **Create a project board** to track enhancements
5. **Share with others** who might find it useful!

## Keeping Planning Agent Updated

To update the planning agent itself:

```bash
cd /home/coder/github-repos/planning-agent

# Make changes to the code

# Commit changes
git add .
git commit -m "Add new feature: ..."

# Push to GitHub
git push origin main
```

## Using Planning Agent from Multiple Machines

After setting up on GitHub, you can use the planning agent on other machines:

```bash
# Clone on another machine
git clone git@github.com:YOUR_USERNAME/planning-agent.git
cd planning-agent

# Install dependencies
npm install

# Link globally
npm link

# Start using
planning-agent scan
```

## Sharing with Team Members

If you want team members to use the planning agent:

1. **Make repository public** (or add them as collaborators)
2. **Document your resource categories** in resources.json
3. **Share your workflow** (how you use it daily)
4. **Consider creating a shared resource library**

---

**Quick Reference**

```bash
# Initial setup
./setup-github.sh

# Daily use
planning-agent scan
planning-agent recommend
planning-agent sync:all --auto

# Weekly review
planning-agent recommend > weekly-review.txt

# Create new project
planning-agent create
```

For more help, see:
- [README.md](README.md) - Full documentation
- [SETUP.md](SETUP.md) - Installation guide
- [EXAMPLES.md](EXAMPLES.md) - Usage examples
- [PROJECT_SUMMARY.md](PROJECT_SUMMARY.md) - Feature overview
