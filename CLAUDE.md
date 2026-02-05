# Planning Agent - Claude Code Project Context

> **Read this file at the start of every session to understand the project.**

## 🚀 IMPORTANT: This Machine Has Superpowers!

**This machine is enhanced with enterprise-grade Claude Code capabilities:**

### ✅ Installed & Active (100% Operational)

1. **🧠 Persistent Memory** (claude-mem v9.0.16)
   - Remembers ALL past sessions across projects
   - Semantic search with progressive disclosure
   - Web viewer at http://localhost:37777
   - MCP tools for intelligent context retrieval

2. **✅ Battle-Tested Workflows** (everything-claude-code v1.2.0)
   - 15+ specialized agents (planner, tdd-guide, code-reviewer, etc.)
   - 30+ domain skills (coding standards, patterns, security)
   - 20+ slash commands (/plan, /tdd, /code-review, /e2e, etc.)
   - 8 global rules enforcing best practices (ACTIVE NOW!)
   - Continuous learning v2 (instinct-based pattern learning)

3. **🎨 Design Intelligence** (ui-ux-pro-max v2.0.1)
   - 67 UI styles (glassmorphism, claymorphism, minimalism, etc.)
   - 96 color palettes (industry-specific)
   - 57 font pairings (curated combinations)
   - 100 industry reasoning rules
   - AI-powered design system generator (WORKING!)

4. **⚡ Auto-Approval Configured**
   - Safe commands run immediately (no approval needed!)
   - Dangerous commands still require confirmation
   - 150+ commands auto-approved (git, npm, python, docker, etc.)

### 📚 Documentation Library

- **Quick Ref**: `~/.claude/QUICK_REFERENCE.md` (one-page cheat sheet)
- **Machine Setup**: `~/.claude/MACHINE_SETUP.md` (complete guide)
- **Integration**: `CLAUDE_CODE_SUPERPOWERS.md` (this repo)
- **Installation**: `~/INSTALLATION_SUCCESS.md` (verification)
- **Persistence**: `~/PERSISTENCE_AND_RECOVERY.md` (recovery guide)

### 🛡️ Persistence Guaranteed

- ✅ Bootstrap script: `~/bootstrap-claude-superpowers.sh`
- ✅ Auto-check on shell startup
- ✅ Quick recovery: `~/bootstrap-claude-superpowers.sh --repair`

**These capabilities are active for ALL projects on this machine, not just Planning Agent!**

---

## Quick Start

```bash
cd /home/coder/github-repos/planning-agent
node src/index.js scan        # Scan all GitHub projects
node src/index.js recommend   # Get recommendations
node src/index.js interactive # Start interactive mode
npm link                      # Make globally available (optional)
```

## Project Overview

**Planning Agent** is an AI-powered tool for managing GitHub projects that combines:
- **Resource Management**: Store and organize links to documentation, tutorials, and tools
- **Project Scanner**: Automatic analysis of Git repositories (tech stack, structure, dependencies)
- **Recommendation Engine**: Smart suggestions for project enhancements
- **Project Generator**: Create new projects from 5 built-in templates
- **GitHub Sync**: Auto-commit and push with intelligent commit messages
- **Interactive CLI**: User-friendly command-line interface

**GitHub URL**: https://github.com/boommark/planning-agent
**Status**: Production-ready, fully deployed

---

## Tech Stack

| Component | Technology | Notes |
|-----------|------------|-------|
| Runtime | Node.js 18+ | ES modules |
| CLI Framework | Commander.js | Command-line interface |
| Prompts | Inquirer.js | Interactive prompts |
| Output | Chalk | Colored terminal output |
| Git Operations | simple-git | Git automation |
| File System | fs-extra | Enhanced file operations |
| Pattern Matching | glob | File discovery |

---

## Key Files & Architecture

### Core Modules
- `src/index.js` - Main CLI entry point with all commands (~600 lines)
- `src/managers/ResourceManager.js` - Resource CRUD operations
- `src/scanners/ProjectScanner.js` - Git repo discovery and analysis
- `src/engines/RecommendationEngine.js` - Enhancement suggestions
- `src/generators/ProjectGenerator.js` - Project creation from templates
- `src/integrations/GitHubSync.js` - Git/GitHub operations

### Configuration
- `src/config/resources.json` - Stored resource links (JSON database)
- `.env` - GitHub token and configuration (NOT committed)
- `.env.example` - Environment template
- `.gitignore` - Excludes .env, node_modules, results/

### Documentation
- `README.md` - Full feature documentation
- `SETUP.md` - Installation and configuration guide
- `EXAMPLES.md` - Real-world usage scenarios
- `GITHUB_SETUP.md` - GitHub integration guide
- `PROJECT_SUMMARY.md` - Technical overview
- `SUCCESS.md` - Deployment success documentation
- `CLAUDE.md` - This file

### Scripts
- `quickstart.sh` - Quick installation script
- `setup-github.sh` - GitHub remote configuration helper
- `create-github-repo.sh` - Automated GitHub repo creation via API
- `push-to-github.sh` - Push helper script

---

## Project Structure

```
planning-agent/
├── src/
│   ├── index.js                    # Main CLI (600+ lines)
│   ├── managers/
│   │   └── ResourceManager.js      # Add, list, search resources
│   ├── scanners/
│   │   └── ProjectScanner.js       # Analyze Git repos
│   ├── engines/
│   │   └── RecommendationEngine.js # Generate suggestions
│   ├── generators/
│   │   └── ProjectGenerator.js     # Create projects from templates
│   ├── integrations/
│   │   └── GitHubSync.js          # Git operations
│   └── config/
│       └── resources.json          # Stored resources
├── results/                        # Scan results (generated)
├── node_modules/                   # Dependencies
├── package.json                    # Project manifest
├── package-lock.json               # Dependency lock
├── .env                           # GitHub token (NOT committed)
├── .env.example                   # Environment template
└── .gitignore                     # Git exclusions
```

---

## Environment Variables

Required in `.env` (already configured):
```bash
GITHUB_TOKEN=your_github_token_here
GITHUB_USERNAME=boommark
```

**Note**: The actual token is stored securely in `.env` and should never be committed to version control.

**Security Notes:**
- `.env` is in `.gitignore` and will NOT be committed
- GitHub token is stored securely for API operations
- Token is used by `create-github-repo.sh` for repository creation

---

## Managed Projects

The Planning Agent currently discovers and manages **5 GitHub projects**:

| Project | Tech Stack | Files | Remote |
|---------|------------|-------|--------|
| pmmsherpa | Next.js, React, TypeScript | 146 | ✅ git@github.com:boommark/pmmsherpa.git |
| Amplify-Aol | Next.js, React | 150 | ✅ git@github.com:boommark/Amplify-Aol.git |
| pma-content | Python | 806 | ✅ git@github.com:boommark/pma-content.git |
| hostinger-management | Basic | 3 | ✅ git@github.com:boommark/hostinger-management.git |
| planning-agent | Node.js CLI | 22 | ✅ git@github.com:boommark/planning-agent.git |

---

## CLI Commands Reference

### Resource Management
```bash
# Add a new resource link
planning-agent resource:add

# List all resources
planning-agent resource:list

# Filter by category
planning-agent resource:list --category documentation

# Search resources
planning-agent resource:search "react"
```

### Project Scanning
```bash
# Scan all GitHub projects
planning-agent scan

# Scan specific project
planning-agent scan:project /path/to/project
```

### Recommendations
```bash
# Get recommendations for all projects
planning-agent recommend

# Get recommendations for specific project
planning-agent recommend:project /path/to/project
```

### Project Creation
```bash
# Create new project (interactive)
planning-agent create
```

Available templates:
- `nextjs-typescript` - Next.js with TypeScript and App Router
- `python-api` - Python FastAPI backend
- `node-cli` - Node.js CLI application
- `documentation` - Documentation project with guides
- `basic` - Basic project with README and .gitignore

### GitHub Sync
```bash
# Sync specific project with auto-generated commit message
planning-agent sync /path/to/project --auto

# Sync with custom commit message
planning-agent sync /path/to/project -m "Your message"

# Sync all projects
planning-agent sync:all --auto
```

### Interactive Mode
```bash
# Start guided interface
planning-agent interactive
```

---

## Resource Storage Format

Resources are stored in `src/config/resources.json`:
```json
{
  "resources": [
    {
      "id": "1234567890",
      "url": "https://example.com",
      "title": "Resource Title",
      "category": "documentation",
      "tags": ["react", "typescript"],
      "addedAt": "2026-02-05T00:00:00.000Z"
    }
  ],
  "categories": {
    "documentation": ["1234567890"],
    "tutorials": [],
    "tools": [],
    "libraries": [],
    "inspiration": [],
    "best-practices": []
  },
  "lastUpdated": "2026-02-05T00:00:00.000Z"
}
```

---

## Project Scanner Analysis Output

When running `planning-agent scan`, each project is analyzed for:

```javascript
{
  name: "project-name",
  path: "/full/path/to/project",
  git: {
    remotes: [{name: "origin", url: "git@github.com:user/repo.git"}],
    branch: "main",
    isDirty: false,
    ahead: 0,
    behind: 0,
    recentCommits: [...]
  },
  techStack: {
    languages: ["Node.js/JavaScript", "Python"],
    frameworks: ["Next.js", "React"],
    tools: ["TypeScript", "ESLint", "Build"]
  },
  structure: {
    directories: ["src", "components", ...],
    fileTypes: {".js": 10, ".ts": 5, ...},
    totalFiles: 150
  },
  dependencies: {
    total: 45,
    production: ["next", "react", ...],
    development: ["typescript", "eslint", ...]
  },
  issues: [
    {type: "documentation", severity: "medium", message: "Missing README.md"}
  ]
}
```

Results are saved to `results/scan-results.json`.

---

## Recommendation System

The recommendation engine generates suggestions based on:

1. **Tech Stack Analysis**
   - Missing TypeScript in Next.js projects
   - Missing testing frameworks
   - Outdated dependencies

2. **Project Structure**
   - Missing documentation directories
   - Missing test directories
   - Poor file organization

3. **Dependencies**
   - Too many dependencies (>50)
   - Missing security scanning
   - Outdated packages

4. **Common Issues**
   - Missing README.md
   - Missing .gitignore
   - No lock file (package-lock.json, yarn.lock, pnpm-lock.yaml)

5. **Resource Matching**
   - Matches saved resources to tech stack
   - Suggests relevant learning materials

6. **Project Ideas**
   - Identifies gaps in portfolio
   - Suggests complementary projects

### Recommendation Priorities

- **High**: Critical improvements (testing, security, major issues)
- **Medium**: Enhancements (documentation, tooling)
- **Low**: Nice-to-haves (learning resources, optimizations)

---

## GitHub Integration

### Repository Creation via API

The `create-github-repo.sh` script uses the GitHub API to create repositories:

```bash
# Usage
./create-github-repo.sh
```

**What it does:**
1. Loads GitHub token from `.env`
2. Creates repository via GitHub API
3. Automatically pushes code to GitHub
4. Handles existing repository scenario

### Auto-Sync Features

The GitHubSync integration provides:

```javascript
// Smart commit message generation
await githubSync.autoSync()
// Generates: "Add 2 file(s), Update 3 file(s)"

// Manual commit
await githubSync.syncToGitHub("Custom message")

// Pull updates
await githubSync.pullFromGitHub()

// Branch management
await githubSync.createBranch("feature-branch")
await githubSync.switchBranch("main")
```

---

## Common Development Tasks

### Install Dependencies
```bash
cd /home/coder/github-repos/planning-agent
npm install
```

### Make Globally Available
```bash
npm link
# Now you can run: planning-agent <command>
```

### Run Without Global Install
```bash
node src/index.js <command>
```

### Add New Resource
```bash
planning-agent resource:add
# Follow prompts to add URL, title, category, tags
```

### Scan All Projects
```bash
planning-agent scan
# Discovers all Git repos in parent directory
# Analyzes tech stack, structure, dependencies
# Saves results to results/scan-results.json
```

### Get Recommendations
```bash
planning-agent recommend
# Generates enhancement suggestions for all projects
# Includes new project ideas
```

### Create New Project
```bash
planning-agent create
# Interactive prompts:
# 1. Project name
# 2. Template selection
# 3. Description
# 4. Git initialization
# 5. GitHub remote setup
```

### Sync Changes
```bash
# Single project with auto-generated message
planning-agent sync /path/to/project --auto

# All projects at once
planning-agent sync:all --auto
```

### Deploy to GitHub
```bash
# If repository doesn't exist yet
./create-github-repo.sh

# If repository exists
git push -u origin main
```

---

## Git Configuration

**User Configuration:**
```bash
git config user.name          # boommk
git config user.email         # boommark@users.noreply.github.com
```

**Remote Configuration:**
```bash
git remote -v                 # origin git@github.com:boommark/planning-agent.git
```

**Branch:**
- Main branch: `main`
- All commits include "Generated with Planning Agent" attribution

---

## Known Issues & Limitations

### Current Limitations
1. **GitHub API**: Requires valid GitHub token in `.env`
2. **SSH Keys**: Assumes SSH keys are configured for GitHub
3. **Node Version**: Requires Node.js 18 or higher
4. **ES Modules**: Uses `"type": "module"` in package.json

### Potential Enhancements
1. GitHub API integration for auto-creating repositories ✅ DONE
2. Support for GitLab, Bitbucket
3. CI/CD pipeline templates
4. Dependency vulnerability scanning
5. Code quality metrics (complexity, coverage)
6. Custom recommendation rules
7. Project dependency graph visualization
8. Integration with project management tools (Jira, Linear)

---

## Change Log

### February 5, 2026 - Initial Release
**Features Implemented:**
- Resource management system (add, list, search)
- Project scanner with tech stack detection
- Recommendation engine with priority scoring
- Project generator with 5 templates
- GitHub sync with auto-commit
- Interactive CLI with Inquirer.js
- Comprehensive documentation (5 guides)

**GitHub Deployment:**
- Created repository via GitHub API
- Pushed 7 commits with full project history
- Deployed at https://github.com/boommark/planning-agent

**Files Created:**
- 6 core source modules
- 8 documentation files
- 3 helper scripts
- package.json with 6 dependencies

---

## Useful Commands

```bash
# Development
npm install                    # Install dependencies
npm link                       # Make globally available
node src/index.js --help       # Show help

# Planning Agent Commands
planning-agent scan            # Scan all projects
planning-agent recommend       # Get recommendations
planning-agent resource:add    # Add resource
planning-agent create          # Create new project
planning-agent sync:all --auto # Sync all to GitHub
planning-agent interactive     # Interactive mode

# Git Commands
git status                     # Check status
git log --oneline              # View commit history
git remote -v                  # View remotes
git push origin main           # Push to GitHub

# GitHub API
./create-github-repo.sh        # Create repo and push
./setup-github.sh              # Configure GitHub remote
```

---

## Daily Workflow Recommendations

### Morning Routine
```bash
planning-agent scan
# Check health of all projects

planning-agent sync:all
# Pull latest changes from all repos
```

### During Work
```bash
planning-agent resource:add
# Save useful links as you discover them
```

### Evening Routine
```bash
planning-agent sync:all --auto
# Commit and push all changes across projects
```

### Weekly Review
```bash
planning-agent recommend > weekly-review.txt
# Generate recommendations report
# Review high-priority items
# Plan next week's tasks
```

---

## Parent Directory Structure

The Planning Agent operates in the GitHub repos directory:

```
/home/coder/github-repos/
├── Amplify-Aol/              # Next.js project
├── hostinger-management/      # Management tools
├── pma-content/              # Python scraper
├── planning-agent/           # This project!
└── pmmsherpa/                # Next.js PMM assistant
```

All projects are automatically discovered and can be managed via the Planning Agent.

---

## Troubleshooting

### Command not found
```bash
# Option 1: Link globally
cd /home/coder/github-repos/planning-agent
npm link

# Option 2: Use full path
node /home/coder/github-repos/planning-agent/src/index.js <command>
```

### Git authentication errors
```bash
# Check SSH keys
ssh -T git@github.com

# Check remote
cd /home/coder/github-repos/planning-agent
git remote -v
```

### GitHub API errors
```bash
# Check token in .env
cat .env | grep GITHUB_TOKEN

# Verify token on GitHub
# https://github.com/settings/tokens
```

### Scan not finding projects
```bash
# Make sure you're in the parent directory
cd /home/coder/github-repos

# Check for .git directories
find . -maxdepth 2 -name ".git" -type d
```

---

## Security Best Practices

1. **Never commit `.env`** - Contains GitHub token
2. **Rotate tokens periodically** - Generate new tokens every 90 days
3. **Use SSH keys for Git** - More secure than HTTPS passwords
4. **Review `.gitignore`** - Ensure sensitive files are excluded
5. **Limit token scopes** - Only grant `repo` access

---

## Future Roadmap

### Planned Features
- [ ] GitHub API for automatic repository creation ✅ DONE
- [ ] Dependency vulnerability scanning
- [ ] Code quality metrics dashboard
- [ ] Custom recommendation rules (user-defined)
- [ ] Project dependency graph visualization
- [ ] Integration with Jira/Linear for task tracking
- [ ] Slack notifications for sync operations
- [ ] VS Code extension
- [ ] Support for GitLab and Bitbucket
- [ ] Multi-language support (i18n)
- [ ] Web dashboard (Next.js frontend)
- [ ] Team collaboration features
- [ ] AI-powered code analysis
- [ ] Automated refactoring suggestions

---

## API Reference (Internal)

### ResourceManager
```javascript
const rm = new ResourceManager()

// CRUD operations
await rm.addResource(url, title, category, tags)
await rm.listResources(category?)
await rm.searchResources(query)
await rm.removeResource(id)
```

### ProjectScanner
```javascript
const scanner = new ProjectScanner(rootDir)

// Scan operations
await scanner.findGitRepositories()
await scanner.analyzeProject(projectPath)
await scanner.scanAll()
```

### RecommendationEngine
```javascript
const engine = new RecommendationEngine(resourceManager)

// Generate recommendations
await engine.generateRecommendations(projectAnalysis)
await engine.generateProjectIdeas(allAnalyses)
```

### ProjectGenerator
```javascript
const generator = new ProjectGenerator(rootDir)

// Create projects
await generator.createProject(name, template, options)
generator.getAvailableTemplates()
```

### GitHubSync
```javascript
const sync = new GitHubSync(projectPath)

// Sync operations
await sync.syncToGitHub(message, options)
await sync.autoSync()
await sync.pullFromGitHub()
await sync.checkGitStatus()
```

---

*Last updated: February 5, 2026 - Planning Agent v1.0.0 Deployed*
