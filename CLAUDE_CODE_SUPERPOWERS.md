# Claude Code Superpowers - Integrated Capabilities

> **This document describes the enhanced capabilities installed on this machine**
> Last Updated: February 5, 2026

## Overview

This machine is equipped with two powerful Claude Code plugin systems that work together to provide:

1. **claude-mem** - Persistent memory across sessions
2. **everything-claude-code** - Battle-tested workflows, agents, and best practices

Together, these create a **"superpower" effect** where Claude Code:
- **Remembers** everything from past sessions (claude-mem)
- **Learns** your patterns and preferences (continuous-learning-v2)
- **Enforces** best practices automatically (rules)
- **Delegates** complex tasks to specialized agents (planner, code-reviewer, etc.)
- **Automates** workflows with hooks and commands

---

## Installed Components

### 1. Claude-Mem (Memory Persistence)

**Repository**: https://github.com/thedotmack/claude-mem
**Version**: 9.0.15
**Status**: ✅ Ready to install

#### What It Does

Claude-Mem provides **persistent memory** that survives across sessions:

- 🧠 **Automatic Context Preservation** - Captures all tool usage during sessions
- 📊 **Progressive Disclosure** - Retrieves relevant context in layers (token-efficient)
- 🔍 **Semantic Search** - Query past work with natural language
- 🖥️ **Web Viewer** - Browse memory at http://localhost:37777
- 🔗 **Citation System** - Reference past observations by ID

#### Installation

```bash
# In Claude Code terminal:
> /plugin marketplace add thedotmack/claude-mem
> /plugin install claude-mem
```

Then restart Claude Code. Memory will automatically start being preserved.

#### Core Components

1. **5 Lifecycle Hooks**
   - SessionStart: Loads relevant context from previous sessions
   - UserPromptSubmit: Captures user prompts
   - PostToolUse: Records tool usage and outcomes
   - Stop: Creates session summaries
   - SessionEnd: Archives observations

2. **SQLite Database**
   - Stores sessions, observations, summaries
   - FTS5 full-text search
   - Located at `~/.claude-mem/data/`

3. **Chroma Vector Database**
   - Hybrid semantic + keyword search
   - Enables intelligent context retrieval

4. **MCP Search Tools** (3-layer workflow)
   - `search` - Get compact index (~50-100 tokens/result)
   - `timeline` - Get chronological context around observations
   - `get_observations` - Fetch full details for specific IDs

5. **Worker Service**
   - HTTP API on port 37777
   - Bun-managed background process
   - Real-time memory viewer UI

#### Usage

**Automatic Operation**:
- Just work normally! claude-mem observes in the background
- Context from previous sessions automatically appears in new sessions

**Manual Search**:
```typescript
// Search for past work
search(query="authentication bug", type="bugfix", limit=10)

// Get chronological context
timeline(observation_id=123)

// Fetch full observation details
get_observations(ids=[123, 456, 789])
```

**Web Viewer**:
```bash
# View all memories at:
http://localhost:37777
```

#### Configuration

Located at `~/.claude-mem/settings.json`:

```json
{
  "model": "claude-sonnet-4",
  "workerPort": 37777,
  "dataDirectory": "~/.claude-mem/data",
  "logLevel": "info",
  "context": {
    "injectRecentSummaries": true,
    "injectRecentObservations": true,
    "maxSummariesPerSession": 3,
    "maxObservations": 10
  }
}
```

---

### 2. Everything-Claude-Code (Workflows & Best Practices)

**Repository**: https://github.com/affaan-m/everything-claude-code
**Version**: 1.2.0
**Status**: ✅ Rules installed, Plugin ready to install
**Author**: Affaan Mustafa (Anthropic hackathon winner)

#### What It Includes

- ✅ **15+ Specialized Agents** - Delegated task handling
- ✅ **30+ Skills** - Domain knowledge and workflow definitions
- ✅ **20+ Commands** - Quick execution slash commands
- ✅ **8 Rules** - Always-follow guidelines (INSTALLED)
- ✅ **Hooks** - Trigger-based automations
- ✅ **MCP Configs** - Pre-configured integrations

#### Installation

**Plugin Installation**:
```bash
# In Claude Code terminal:
> /plugin marketplace add affaan-m/everything-claude-code
> /plugin install everything-claude-code@everything-claude-code
```

**Rules (Already Installed)**:
```bash
~/.claude/rules/
  ✅ security.md         # No hardcoded secrets, validate inputs
  ✅ coding-style.md     # Immutability, file limits (<800 lines)
  ✅ testing.md          # TDD, 80%+ coverage requirement
  ✅ git-workflow.md     # Commit format, PR guidelines
  ✅ agents.md           # When to delegate to subagents
  ✅ performance.md      # Model selection, context management
  ✅ patterns.md         # Best practices and anti-patterns
  ✅ hooks.md            # Hook usage guidelines
```

---

## Key Features & Workflows

### A. Persistent Memory (claude-mem)

**How It Works**:

```
Session 1: You fix a bug in authentication
    ↓
claude-mem captures: prompts, tool calls, files touched, outcome
    ↓
Summary stored: "Fixed JWT token refresh issue in AuthService.ts"
    ↓
Session 2 (next day): You ask "how does authentication work?"
    ↓
claude-mem automatically injects: Summary from Session 1
    ↓
Claude knows about the bug fix without you explaining!
```

**Progressive Disclosure** (Token-Efficient):

```
Layer 1: Summaries (10-30 tokens each)
    "Fixed auth bug" → Relevant? Yes
    ↓
Layer 2: Timeline (100-200 tokens)
    "Modified AuthService.ts, added token refresh logic"
    ↓
Layer 3: Full Observations (500-1000 tokens each)
    Complete details of the bug fix
```

This saves **~10x tokens** compared to loading everything upfront!

### B. Continuous Learning v2 (Instinct-Based)

**What Are Instincts?**

Instincts are **atomic learned behaviors** with confidence scoring:

```yaml
---
id: prefer-functional-style
trigger: "when writing new functions"
confidence: 0.7
domain: "code-style"
source: "session-observation"
---

# Prefer Functional Style

## Action
Use functional patterns over classes when appropriate.

## Evidence
- Observed 5 instances of functional pattern preference
- User corrected class-based approach to functional on 2025-01-15
```

**How It Works**:

```
1. Hooks capture your work (PreToolUse/PostToolUse)
    ↓
2. Observer agent (background, Haiku) detects patterns:
    - User corrections → new instinct
    - Repeated workflows → new instinct
    - Error resolutions → new instinct
    ↓
3. Instincts stored with confidence (0.3-0.9)
    ↓
4. /evolve clusters related instincts into:
    - Commands (workflows)
    - Skills (domain knowledge)
    - Agents (specialists)
```

**Commands**:
```bash
/instinct-status        # Show learned instincts with confidence
/evolve                 # Cluster instincts into skills/commands
/instinct-export        # Share your patterns
/instinct-import        # Import patterns from others
```

**Setup** (after plugin install):
```json
// Add to ~/.claude/settings.json
{
  "hooks": {
    "PreToolUse": [{
      "matcher": "*",
      "hooks": [{
        "type": "command",
        "command": "${CLAUDE_PLUGIN_ROOT}/skills/continuous-learning-v2/hooks/observe.sh pre"
      }]
    }],
    "PostToolUse": [{
      "matcher": "*",
      "hooks": [{
        "type": "command",
        "command": "${CLAUDE_PLUGIN_ROOT}/skills/continuous-learning-v2/hooks/observe.sh post"
      }]
    }]
  }
}
```

### C. Specialized Agents

**Available Agents** (everything-claude-code):

| Agent | Purpose | Model | Tools |
|-------|---------|-------|-------|
| **planner** | Feature planning, architecture | opus | Read, Grep, Glob |
| **tdd-guide** | Test-driven development | sonnet | Read, Write, Edit, Bash |
| **code-reviewer** | Quality & security review | opus | Read, Grep, Glob, Bash |
| **security-reviewer** | Vulnerability analysis | opus | Read, Grep, Glob |
| **build-error-resolver** | Fix build/compile errors | sonnet | Read, Edit, Bash |
| **e2e-runner** | Playwright E2E testing | sonnet | Read, Write, Bash |
| **refactor-cleaner** | Dead code removal | sonnet | Read, Edit, Grep |
| **doc-updater** | Documentation sync | sonnet | Read, Write, Edit |
| **architect** | System design decisions | opus | Read, Grep, Glob |
| **go-reviewer** | Go code review | opus | Read, Grep, Glob |
| **go-build-resolver** | Fix Go build errors | sonnet | Read, Edit, Bash |
| **python-reviewer** | Python code review | opus | Read, Grep, Glob |
| **database-reviewer** | Database schema review | opus | Read, Grep |

**When to Use**:
- Complex tasks → delegate to specialized agent
- Main context getting full → offload to agent
- Need expert analysis → use domain-specific agent

### D. Commands (Slash Commands)

**Most Useful Commands**:

```bash
# Planning & Development
/plan "Add user authentication"    # Create implementation plan
/tdd "Calculate liquidity score"   # Test-driven development
/e2e "User login flow"             # Generate E2E tests

# Quality & Review
/code-review                       # Full code quality review
/build-fix                         # Fix build errors
/refactor-clean                    # Remove dead code

# Learning & Evolution
/learn                             # Extract patterns mid-session
/checkpoint                        # Save verification state
/verify                            # Run verification loop
/skill-create                      # Generate skills from git history

# Go-specific
/go-review                         # Go code review
/go-test                           # Go TDD workflow
/go-build                          # Fix Go build errors

# Instinct Management
/instinct-status                   # View learned instincts
/instinct-import <file>            # Import instincts
/instinct-export                   # Export instincts
/evolve                            # Cluster instincts → skills
```

### E. Skills (Domain Knowledge)

**Skill Categories**:

```
~/.claude/skills/ (after plugin install)
├── coding-standards/          # Language best practices
│   ├── javascript.md
│   ├── typescript.md
│   ├── python.md
│   └── go.md
│
├── backend-patterns/          # API, database, caching
│   ├── api-design.md
│   ├── database-design.md
│   └── caching-strategies.md
│
├── frontend-patterns/         # React, Next.js
│   ├── react-patterns.md
│   ├── nextjs-patterns.md
│   └── state-management.md
│
├── tdd-workflow/              # Test-driven development
│   └── SKILL.md
│
├── security-review/           # Security checklist
│   └── SKILL.md
│
├── continuous-learning-v2/    # Instinct-based learning
│   ├── SKILL.md
│   ├── hooks/
│   └── agents/
│
├── golang-patterns/           # Go idioms (NEW)
│   └── SKILL.md
│
├── golang-testing/            # Go testing patterns (NEW)
│   └── SKILL.md
│
└── verification-loop/         # Continuous verification
    └── SKILL.md
```

### F. Rules (Always-Follow Guidelines)

**Installed Rules** (`~/.claude/rules/`):

1. **security.md** - Security-first development
   - No hardcoded secrets
   - Always validate user input
   - Use parameterized queries
   - Implement rate limiting

2. **coding-style.md** - Code quality standards
   - **IMMUTABILITY**: Never mutate, always create new objects
   - **FILE SIZE**: 200-400 lines typical, 800 max
   - **ERROR HANDLING**: Comprehensive try/catch
   - **INPUT VALIDATION**: Always validate (use Zod)

3. **testing.md** - Testing requirements
   - **TDD**: Write tests FIRST
   - **COVERAGE**: 80% minimum, 100% for critical code
   - **TEST TYPES**: Unit, integration, E2E

4. **git-workflow.md** - Git best practices
   - Commit message format
   - PR description template
   - Branch naming conventions

5. **agents.md** - When to delegate
   - Use planner for complex features
   - Use code-reviewer before PRs
   - Use tdd-guide for new implementations

6. **performance.md** - Token optimization
   - Model selection (Haiku vs Sonnet vs Opus)
   - Context window management
   - Background processes

7. **patterns.md** - Best practices
   - Functional patterns
   - Separation of concerns
   - DRY principle

8. **hooks.md** - Hook usage
   - When to use hooks
   - Hook best practices
   - Privacy considerations

---

## Integrated Workflows

### Workflow 1: Feature Implementation (Full Stack)

```bash
# Step 1: Plan (uses planner agent)
/plan "Add two-factor authentication"

# Step 2: Implement with TDD (uses tdd-guide agent)
/tdd "Generate TOTP tokens"
/tdd "Verify TOTP tokens"
/tdd "2FA enrollment flow"

# Step 3: E2E Testing (uses e2e-runner agent)
/e2e "User enables 2FA and logs in"

# Step 4: Security Review (uses security-reviewer agent)
/code-review

# Step 5: Commit & PR
# (Rules ensure: proper commit format, 80%+ coverage, no hardcoded secrets)
```

**What Happens Behind the Scenes**:
- claude-mem **remembers** your auth system from past sessions
- Rules **enforce** TDD, security checks, immutability
- Agents **handle** complex tasks in isolation
- Hooks **capture** patterns for future learning
- Instincts **evolve** based on your corrections

### Workflow 2: Bug Investigation

```bash
# Search past work with claude-mem
search(query="payment processing error", type="bugfix")

# Get timeline of related changes
timeline(observation_id=456)

# Fetch full context
get_observations(ids=[456, 457, 458])

# Fix with TDD (write failing test first)
/tdd "Reproduce payment processing bug"

# Code review before committing
/code-review
```

### Workflow 3: Learning from Repository

```bash
# Generate skills from git history
/skill-create --instincts

# Review learned patterns
/instinct-status

# Cluster related patterns
/evolve

# Result: Custom agents/skills/commands based on YOUR codebase!
```

---

## Token Optimization Strategies

### 1. Progressive Disclosure (claude-mem)

```
❌ Bad: Load all context upfront (10,000 tokens)

✅ Good: Layer approach
    - Layer 1: Summaries (300 tokens) → Identify relevant sessions
    - Layer 2: Timeline (800 tokens) → See chronological context
    - Layer 3: Full details (2,000 tokens) → Only for filtered IDs

Total: 3,100 tokens (69% savings!)
```

### 2. Agent Delegation (everything-claude-code)

```
❌ Bad: Main context analyzes entire codebase (150,000 tokens)

✅ Good: Delegate to code-reviewer agent
    - Main context: 20,000 tokens
    - Agent context: 50,000 tokens (isolated)
    - Agent returns: Summary (1,000 tokens)

Main context usage: 21,000 tokens vs 150,000 tokens (86% savings!)
```

### 3. Model Selection (performance.md rule)

```
Task Types:

Haiku (fast, cheap):
  - File operations
  - Simple edits
  - Pattern detection (Observer agent)

Sonnet (balanced):
  - Feature implementation
  - TDD workflows
  - Build fixes

Opus (deep reasoning):
  - Architecture planning
  - Security review
  - Complex refactoring
```

---

## Best Practices for This Machine

### DO:

✅ **Trust the memory system** - Just work normally, claude-mem handles context
✅ **Use slash commands** - `/plan`, `/tdd`, `/code-review` for common tasks
✅ **Let agents handle complex work** - Delegate when tasks are multi-step
✅ **Review instincts periodically** - `/instinct-status` to see what's been learned
✅ **Search before asking** - Use `search()` to find past solutions
✅ **Follow the rules** - They enforce battle-tested best practices

### DON'T:

❌ **Don't repeat context** - claude-mem already has it
❌ **Don't skip TDD** - testing.md rule requires it
❌ **Don't mutate objects** - coding-style.md rule forbids it
❌ **Don't ignore code reviews** - Use `/code-review` before PRs
❌ **Don't hardcode secrets** - security.md rule catches this

---

## File Locations

### Claude Code Config
```
~/.claude/
├── settings.local.json       # Permissions (already configured)
├── rules/                    # ✅ Installed (8 rules)
│   ├── security.md
│   ├── coding-style.md
│   ├── testing.md
│   └── ... (5 more)
├── skills/                   # (Installed via plugin)
├── agents/                   # (Installed via plugin)
├── commands/                 # (Installed via plugin)
└── hooks/                    # (Installed via plugin)
```

### Claude-Mem Data
```
~/.claude-mem/
├── settings.json             # Configuration
├── data/
│   ├── sessions.db           # SQLite database
│   └── chroma/               # Vector database
└── logs/
    └── worker-*.log          # Service logs
```

### Continuous Learning v2 Data
```
~/.claude/homunculus/
├── observations.jsonl        # Current session observations
├── instincts/
│   ├── personal/             # Your learned patterns
│   └── inherited/            # Imported patterns
└── evolved/
    ├── agents/               # Generated agents
    ├── skills/               # Generated skills
    └── commands/             # Generated commands
```

---

## Quick Reference Card

### Memory Operations
```typescript
// Search past work
search(query="your search", type="bugfix|feature|refactor")

// Get context timeline
timeline(observation_id=123)

// Fetch full details
get_observations(ids=[123, 456])
```

### Common Commands
```bash
/plan "feature description"        # Create implementation plan
/tdd "function description"        # Test-driven development
/code-review                       # Quality & security review
/e2e "user flow description"       # E2E test generation
/build-fix                         # Fix build errors
/refactor-clean                    # Remove dead code
/instinct-status                   # View learned patterns
/evolve                            # Cluster instincts into skills
```

### Web Interfaces
```
Memory Viewer:  http://localhost:37777
```

---

## Installation Checklist

- [x] Clone claude-mem repository
- [x] Clone everything-claude-code repository
- [x] Install rules to ~/.claude/rules/
- [ ] Install claude-mem plugin
- [ ] Install everything-claude-code plugin
- [ ] Configure continuous-learning-v2 hooks (optional)
- [ ] Restart Claude Code

---

## Next Steps

1. **Install Plugins**:
   ```bash
   # In Claude Code terminal:
   /plugin marketplace add thedotmack/claude-mem
   /plugin install claude-mem

   /plugin marketplace add affaan-m/everything-claude-code
   /plugin install everything-claude-code@everything-claude-code
   ```

2. **Restart Claude Code**:
   ```bash
   # Exit and restart your Claude Code session
   ```

3. **Verify Installation**:
   ```bash
   # Check memory service
   http://localhost:37777

   # Check available commands
   /help

   # Check rules are active
   # (They should appear in system prompts)
   ```

4. **Optional - Enable Continuous Learning**:
   - Edit `~/.claude/settings.json`
   - Add PreToolUse/PostToolUse hooks (see Continuous Learning v2 section)

5. **Start Using**:
   ```bash
   # Try a command
   /plan "Your next feature"

   # Search memory (if you had previous sessions)
   search(query="authentication")

   # Check learned patterns
   /instinct-status
   ```

---

## Troubleshooting

### Claude-Mem Not Starting

```bash
# Check worker service
cd ~/.claude/plugins/marketplaces/thedotmack
npm run worker:status

# View logs
npm run worker:logs

# Restart service
npm run worker:restart
```

### Commands Not Available

```bash
# Verify plugin installation
/plugin list

# Reinstall if needed
/plugin uninstall everything-claude-code@everything-claude-code
/plugin install everything-claude-code@everything-claude-code
```

### Rules Not Being Enforced

```bash
# Verify rules are in place
ls -la ~/.claude/rules/

# Rules should appear in system prompts automatically
# If not, check Claude Code version (requires v2.1.0+)
```

---

## Resources

### Documentation
- **claude-mem**: https://docs.claude-mem.ai/
- **everything-claude-code**: https://github.com/affaan-m/everything-claude-code

### Guides
- **Shorthand Guide**: https://x.com/affaanmustafa/status/2012378465664745795
- **Longform Guide**: https://x.com/affaanmustafa/status/2014040193557471352

### Repositories
- **claude-mem**: https://github.com/thedotmack/claude-mem
- **everything-claude-code**: https://github.com/affaan-m/everything-claude-code

---

**Built with**: Claude Agent SDK, Claude Code, TypeScript, Node.js
**Maintained by**: Local installation on this machine
**Last Updated**: February 5, 2026

---

*"Two powerful systems working together: Memory that never forgets + Workflows that never fail"*
