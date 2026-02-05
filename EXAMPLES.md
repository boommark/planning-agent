# Planning Agent - Usage Examples

This guide provides real-world examples of how to use the Planning Agent effectively.

## Scenario 1: Starting Your Day

### Morning Routine
```bash
# Pull latest changes from all projects
planning-agent sync:all

# Check project health
planning-agent scan

# Review what needs attention
planning-agent recommend
```

**Output example**:
```
🔍 Scanning projects...

✓ Found 4 project(s):

📁 pmmsherpa
   Branch: main
   Status: 2 files modified
   Tech: Next.js, React, TypeScript

📁 pma-content
   Branch: master
   Status: Clean
   Tech: Python
   ⚠️  1 issue: Missing README.md
```

## Scenario 2: Building a Resource Library

### Adding Resources as You Work

```bash
# Add React documentation
planning-agent resource:add
# URL: https://react.dev
# Title: React Documentation
# Category: documentation
# Tags: react, frontend, javascript

# Add TypeScript handbook
planning-agent resource:add
# URL: https://www.typescriptlang.org/docs/
# Title: TypeScript Handbook
# Category: documentation
# Tags: typescript, javascript

# Add a useful tool
planning-agent resource:add
# URL: https://github.com/vitejs/vite
# Title: Vite - Next Generation Frontend Tooling
# Category: tools
# Tags: build-tool, vite, frontend
```

### Viewing Your Resources

```bash
# List all resources
planning-agent resource:list

# Filter by category
planning-agent resource:list --category documentation

# Search for specific topics
planning-agent resource:search "react"
planning-agent resource:search "typescript"
```

## Scenario 3: Analyzing a Specific Project

### Deep Dive into pmmsherpa

```bash
# Detailed project analysis
planning-agent scan:project /home/coder/github-repos/pmmsherpa
```

**Output**:
```
📁 pmmsherpa

Git Information:
  Branch: main
  Status: Clean
  Remote: git@github.com:boommark/pmmsherpa.git

Tech Stack:
  Languages: Node.js/JavaScript
  Frameworks: Next.js, React
  Tools: TypeScript, ESLint, Build

Structure:
  Total Files: 146
  Directories: 25

Dependencies:
  Total: 45
  Production: 30
  Development: 15
```

### Get Targeted Recommendations

```bash
planning-agent recommend:project /home/coder/github-repos/pmmsherpa
```

**Output**:
```
💡 Recommendations for pmmsherpa:

1. [HIGH] Add automated testing
   Implement unit and integration tests to ensure code quality
   Effort: high | Impact: high

2. [HIGH] Set up dependency security scanning
   Add automated security scanning with tools like Dependabot
   Effort: low | Impact: high

3. [MEDIUM] Implement Next.js App Router features
   Use Server Components for better performance
   Effort: medium | Impact: high
```

## Scenario 4: Creating a New Project

### Interactive Project Creation

```bash
planning-agent create
```

**Interactive prompts**:
```
? Project name: my-analytics-dashboard
? Select project template: nextjs-typescript - Next.js with TypeScript and App Router
? Project description: Analytics dashboard for project metrics
? Initialize Git repository? Yes
? GitHub username: boommark
```

**Result**:
```
🚀 Creating project...

✓ Project created successfully!

📁 /home/coder/github-repos/my-analytics-dashboard

Git Information:
  Initialized: Yes
  Branch: main

📝 Next Steps:
  1. Create repository on GitHub: https://github.com/new
  2. Use repository name: my-analytics-dashboard
  3. Push to GitHub:
     cd my-analytics-dashboard && git push -u origin main

🎉 Happy coding!
```

## Scenario 5: Getting Project Ideas

### Discover New Project Opportunities

```bash
planning-agent recommend
```

Look for the "New Project Ideas" section:

```
🚀 New Project Ideas:

1. Build a unified API gateway
   Create a centralized API that aggregates data from all your projects
   Tech Stack: Node.js, Express, GraphQL
   Complexity: medium | Value: high

2. Build a project analytics dashboard
   Monitor and analyze metrics from all your GitHub projects
   Tech Stack: Next.js, GitHub API, Chart.js
   Complexity: medium | Value: medium

3. Create a CI/CD automation suite
   Build automated workflows for testing and deploying your projects
   Tech Stack: GitHub Actions, Docker, Node.js
   Complexity: medium | Value: high
```

## Scenario 6: Syncing Projects with GitHub

### Single Project Sync

```bash
# With custom commit message
planning-agent sync /home/coder/github-repos/pmmsherpa -m "Add new dashboard feature"

# Auto-generate commit message
planning-agent sync /home/coder/github-repos/pmmsherpa --auto
```

**Output**:
```
🔄 Syncing with GitHub...

✓ Successfully synced to origin/main
  Commit: a3f2b1c - Add 2 file(s), Update 3 file(s)
```

### Sync All Projects

```bash
# Evening routine: commit and push all changes
planning-agent sync:all --auto
```

**Output**:
```
🔄 Syncing all projects...

Syncing pmmsherpa...
  ✓ Successfully synced to origin/main

Syncing pma-content...
  ⊘ Nothing to sync - already up to date

Syncing Amplify-Aol...
  ✓ Successfully synced to origin/main

Syncing hostinger-management...
  ⊘ Nothing to sync - already up to date
```

## Scenario 7: Interactive Mode

### Guided Experience

```bash
planning-agent interactive
```

**Menu**:
```
? What would you like to do?
  📚 Manage Resources
  🔍 Scan Projects
  💡 Get Recommendations
  🚀 Create New Project
  🔄 Sync with GitHub
  ❌ Exit
```

This is perfect for learning the tool or when you're not sure what command to use!

## Scenario 8: Project Templates

### Available Templates

```bash
# When creating a project, you can choose from:

1. nextjs-typescript
   - Next.js 14 with App Router
   - TypeScript configured
   - ESLint and Prettier setup
   - Tailwind CSS ready

2. python-api
   - FastAPI framework
   - Pydantic models
   - Uvicorn server
   - Structure for routes and models

3. node-cli
   - Commander.js for CLI
   - Inquirer for prompts
   - Chalk for colored output
   - Ready to publish as npm package

4. documentation
   - Structured docs folder
   - Getting started guide
   - API reference template
   - Contributing guidelines

5. basic
   - README.md
   - .gitignore
   - Git initialized
```

## Scenario 9: Weekly Review Workflow

### Monday Morning Review

```bash
# 1. Scan all projects
planning-agent scan > weekly-scan-$(date +%Y-%m-%d).txt

# 2. Get recommendations
planning-agent recommend > weekly-recommendations-$(date +%Y-%m-%d).txt

# 3. Review resources
planning-agent resource:list

# 4. Plan the week based on high-priority recommendations
```

## Scenario 10: Resource-Driven Development

### Match Resources to Projects

```bash
# Add resources with good tags
planning-agent resource:add
# URL: https://nextjs.org/docs/app/building-your-application/testing
# Title: Next.js Testing Documentation
# Category: documentation
# Tags: nextjs, testing, jest, react

# When you run recommendations, related resources appear!
planning-agent recommend:project /home/coder/github-repos/pmmsherpa
```

**Output includes**:
```
💡 Recommendations:

1. [HIGH] Add automated testing
   ...

2. [LOW] Explore: Next.js Testing Documentation
   Relevant resource for your tech stack
   Link: https://nextjs.org/docs/app/building-your-application/testing
```

## Best Practices

### 1. Consistent Resource Tagging
```bash
# Good tags (specific, searchable)
Tags: react, hooks, state-management, redux

# Less useful tags (too generic)
Tags: code, web, programming
```

### 2. Regular Scanning Schedule
```bash
# Add to your shell profile for daily reminders
alias morning="planning-agent scan && planning-agent recommend"
alias evening="planning-agent sync:all --auto"
```

### 3. Project Organization
```
github-repos/
├── planning-agent/        # Your planning agent
├── active-projects/
│   ├── pmmsherpa/
│   └── Amplify-Aol/
├── experiments/
│   └── test-project/
└── archived/
    └── old-project/
```

### 4. Commit Message Patterns
```bash
# Let auto-sync generate messages
planning-agent sync:all --auto

# Or use semantic commit messages
planning-agent sync /path/to/project -m "feat: add user authentication"
planning-agent sync /path/to/project -m "fix: resolve login bug"
planning-agent sync /path/to/project -m "docs: update API documentation"
```

## Pro Tips

1. **Use scan results as a portfolio tracker**: Export scan results and track your project evolution over time

2. **Build project templates**: If you create similar projects often, contribute new templates to the generator

3. **Automate with cron**: Set up daily scans and recommendations
   ```bash
   # Add to crontab
   0 9 * * * cd /path/to/github-repos && planning-agent scan
   ```

4. **Combine with CI/CD**: Use recommendations to identify automation opportunities

5. **Share resources with team**: Export and share your resources.json with teammates

## Troubleshooting Examples

### Issue: Scan doesn't find a project
```bash
# Check if directory has .git folder
ls -la /path/to/project/.git

# Make sure you're in the parent directory
cd /home/coder/github-repos
planning-agent scan
```

### Issue: Sync fails
```bash
# Check git status manually
cd /path/to/project
git status
git remote -v

# Fix remote if needed
git remote add origin git@github.com:username/repo.git
```

### Issue: Can't run planning-agent command
```bash
# Use full path
node /home/coder/github-repos/planning-agent/src/index.js scan

# Or link globally
cd /home/coder/github-repos/planning-agent
npm link
```

---

For more information, see [README.md](README.md) and [SETUP.md](SETUP.md).
