# Planning Agent Setup Guide

## Quick Installation

1. **Install dependencies**:
   ```bash
   cd planning-agent
   npm install
   ```

2. **Make globally available** (optional):
   ```bash
   npm link
   ```
   Now you can run `planning-agent` from anywhere!

## First Run

### Option 1: Interactive Mode (Recommended)
```bash
node src/index.js interactive
```

### Option 2: Direct Commands
```bash
# Scan your existing projects
node src/index.js scan

# Get recommendations
node src/index.js recommend

# Add a resource
node src/index.js resource:add
```

## Setting Up GitHub Integration

### For the Planning Agent Repository

1. **Create a new repository on GitHub**:
   - Go to https://github.com/new
   - Repository name: `planning-agent`
   - Description: "AI-powered planning agent for GitHub project management"
   - Leave "Initialize with README" unchecked

2. **Add the remote and push**:
   ```bash
   cd planning-agent
   git remote add origin git@github.com:YOUR_USERNAME/planning-agent.git
   git push -u origin main
   ```

### For Managing Your Existing Projects

The planning agent can already see and analyze your existing projects:
- Amplify-Aol
- hostinger-management
- pma-content
- pmmsherpa

Run `planning-agent scan` to analyze all of them at once!

## Usage Examples

### 1. Build Your Resource Library

Add helpful links as you discover them:

```bash
planning-agent resource:add
# URL: https://nextjs.org/docs
# Title: Next.js Documentation
# Category: documentation
# Tags: nextjs, react, web
```

### 2. Regular Project Health Checks

```bash
# Scan all projects
planning-agent scan

# Get recommendations
planning-agent recommend

# Focus on a specific project
planning-agent recommend:project /path/to/pmmsherpa
```

### 3. Create New Projects

```bash
planning-agent create
# Follow the prompts to create a new project with:
# - Pre-configured templates
# - Git initialization
# - GitHub remote setup
```

### 4. Keep Projects Synced

```bash
# Sync a specific project
planning-agent sync /path/to/project --auto

# Sync all projects at once
planning-agent sync:all --auto
```

## Workflow Recommendations

### Daily Workflow
1. Morning: `planning-agent sync:all` (pull latest changes)
2. Work on your projects
3. Evening: `planning-agent sync:all --auto` (commit and push changes)

### Weekly Review
1. `planning-agent scan` - Check project health
2. `planning-agent recommend` - Review recommendations
3. Add any new resources you discovered
4. Plan next week's tasks based on recommendations

### Starting a New Project
1. `planning-agent recommend` - Review project ideas
2. `planning-agent create` - Create from template
3. Add resources related to your new project
4. Get started with best practices baked in!

## Tips for Best Results

1. **Add Resources Regularly**: The more resources you add, the better recommendations you'll get
2. **Categorize Resources**: Use categories to organize (documentation, tutorials, tools, etc.)
3. **Tag Everything**: Tags help match resources to your tech stack
4. **Run Scans Weekly**: Track project health over time
5. **Review Recommendations**: Prioritize based on effort vs. impact

## Troubleshooting

### Command not found
If `planning-agent` command isn't working after `npm link`:
```bash
node /full/path/to/planning-agent/src/index.js <command>
```

### Git errors
Make sure your projects have proper Git remotes configured:
```bash
cd your-project
git remote -v
```

### Permission errors
On Linux/Mac, you may need to make the script executable:
```bash
chmod +x src/index.js
```

## Next Steps

1. Set up your GitHub repository (see above)
2. Add 5-10 resources you frequently reference
3. Run your first scan: `planning-agent scan`
4. Review recommendations: `planning-agent recommend`
5. Create a new project: `planning-agent create`

## Getting Help

- Run `planning-agent --help` for command list
- Run `planning-agent <command> --help` for command-specific help
- Check the [README.md](README.md) for detailed documentation

Happy planning!
