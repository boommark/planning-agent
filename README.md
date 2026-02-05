# Planning Agent

An AI-powered planning agent that scans your GitHub projects, manages resource links, generates enhancement recommendations, and helps create new projects with GitHub integration.

## Features

- **Resource Management**: Add, list, and search links to documentation, tutorials, tools, and other resources
- **Project Scanner**: Analyze existing GitHub projects for tech stack, structure, and dependencies
- **Recommendation Engine**: Generate smart recommendations for project enhancements based on analysis and resources
- **Project Generator**: Create new projects from templates with automatic Git initialization
- **GitHub Sync**: Automatically commit and push changes to GitHub repositories
- **Interactive CLI**: User-friendly command-line interface with interactive prompts

## Installation

```bash
cd planning-agent
npm install
npm link  # Makes the command globally available
```

## Quick Start

### Interactive Mode (Recommended)

```bash
planning-agent interactive
```

This starts an interactive menu where you can:
- Manage resources
- Scan projects
- Get recommendations
- Create new projects
- Sync with GitHub

## Commands

### Resource Management

```bash
# Add a new resource
planning-agent resource:add

# List all resources
planning-agent resource:list

# List resources by category
planning-agent resource:list --category tutorials

# Search resources
planning-agent resource:search "react"
```

### Project Scanning

```bash
# Scan all GitHub projects in the parent directory
planning-agent scan

# Scan a specific project
planning-agent scan:project /path/to/project
```

The scanner analyzes:
- Git information (branch, remotes, status)
- Tech stack (languages, frameworks, tools)
- Project structure (directories, file types)
- Dependencies (production and development)
- Common issues (missing README, .gitignore, etc.)

### Recommendations

```bash
# Get recommendations for all projects
planning-agent recommend

# Get recommendations for a specific project
planning-agent recommend:project /path/to/project
```

Recommendations include:
- Code quality improvements
- Missing documentation
- Security enhancements
- Performance optimizations
- Tech stack suggestions
- Relevant resources from your collection
- New project ideas

### Project Creation

```bash
# Create a new project (interactive)
planning-agent create
```

Available templates:
- **nextjs-typescript**: Next.js with TypeScript and App Router
- **python-api**: Python FastAPI backend
- **node-cli**: Node.js CLI application
- **documentation**: Documentation project with guides
- **basic**: Basic project with README and .gitignore

### GitHub Sync

```bash
# Sync a specific project
planning-agent sync /path/to/project -m "Your commit message"

# Auto-generate commit message
planning-agent sync /path/to/project --auto

# Sync all projects
planning-agent sync:all --auto
```

## Architecture

```
planning-agent/
├── src/
│   ├── index.js                    # Main CLI entry point
│   ├── managers/
│   │   └── ResourceManager.js      # Resource link management
│   ├── scanners/
│   │   └── ProjectScanner.js       # GitHub project analysis
│   ├── engines/
│   │   └── RecommendationEngine.js # Enhancement recommendations
│   ├── generators/
│   │   └── ProjectGenerator.js     # New project creation
│   ├── integrations/
│   │   └── GitHubSync.js           # Git/GitHub operations
│   └── config/
│       └── resources.json          # Stored resources
├── package.json
└── README.md
```

## Use Cases

### 1. Project Portfolio Management

Scan all your GitHub projects to get an overview of your tech stack, identify common patterns, and find areas for improvement.

```bash
planning-agent scan
planning-agent recommend
```

### 2. Learning Resource Organization

Store links to tutorials, documentation, and best practices, then get relevant suggestions when working on projects.

```bash
planning-agent resource:add
# Add multiple resources
planning-agent recommend  # See resource suggestions based on your projects
```

### 3. New Project Bootstrapping

Quickly create new projects with proper structure, Git initialization, and GitHub remote setup.

```bash
planning-agent create
# Follow the prompts to create a new project
```

### 4. Automated Project Sync

Keep all your projects in sync with GitHub using smart commit messages.

```bash
planning-agent sync:all --auto
```

## Example Workflow

1. **Add Resources**:
   ```bash
   planning-agent resource:add
   # Add links to React docs, TypeScript handbook, etc.
   ```

2. **Scan Projects**:
   ```bash
   planning-agent scan
   # Discovers: Amplify-Aol, hostinger-management, pma-content, pmmsherpa
   ```

3. **Get Recommendations**:
   ```bash
   planning-agent recommend
   # Shows:
   # - Amplify-Aol: Add TypeScript, implement tests
   # - pma-content: Add type hints, setup virtual env
   # - All: Add security scanning, improve documentation
   # New Project Ideas: API gateway, analytics dashboard
   ```

4. **Create New Project**:
   ```bash
   planning-agent create
   # Create "project-analytics" with Next.js template
   ```

5. **Sync Changes**:
   ```bash
   planning-agent sync:all --auto
   # Commits and pushes all modified projects
   ```

## Configuration

Resources are stored in `src/config/resources.json`. The file structure:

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
    ...
  },
  "lastUpdated": "2026-02-05T00:00:00.000Z"
}
```

## Tips

- Use the interactive mode for a guided experience
- Add resources as you discover them to build your knowledge base
- Run `planning-agent scan` regularly to track project health
- Use `planning-agent sync:all --auto` before starting work to pull latest changes
- Check recommendations before starting new features

## Roadmap

- [ ] GitHub API integration for automatic repository creation
- [ ] Support for more project templates
- [ ] Custom recommendation rules
- [ ] Project dependency graph visualization
- [ ] Automated security vulnerability scanning
- [ ] Integration with project management tools
- [ ] AI-powered code analysis
- [ ] Multi-language support

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

MIT

---

*Generated by Planning Agent on 2026-02-05*
