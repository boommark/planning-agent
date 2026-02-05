import fs from 'fs-extra';
import path from 'path';
import { simpleGit } from 'simple-git';
import { glob } from 'glob';

export class ProjectScanner {
  constructor(rootDir) {
    this.rootDir = rootDir || process.cwd();
  }

  async findGitRepositories() {
    const gitDirs = await glob('*/.git', {
      cwd: this.rootDir,
      absolute: true,
      ignore: ['node_modules/**', '**/node_modules/**']
    });

    return gitDirs.map(gitDir => path.dirname(gitDir));
  }

  async analyzeProject(projectPath) {
    const git = simpleGit(projectPath);
    const projectName = path.basename(projectPath);

    try {
      const remotes = await git.getRemotes(true);
      const status = await git.status();
      const log = await git.log({ maxCount: 5 });

      const analysis = {
        name: projectName,
        path: projectPath,
        git: {
          remotes: remotes.map(r => ({ name: r.name, url: r.refs.fetch })),
          branch: status.current,
          isDirty: !status.isClean(),
          ahead: status.ahead,
          behind: status.behind,
          recentCommits: log.all.map(c => ({
            hash: c.hash.substring(0, 7),
            message: c.message,
            author: c.author_name,
            date: c.date
          }))
        },
        techStack: await this.detectTechStack(projectPath),
        structure: await this.analyzeStructure(projectPath),
        dependencies: await this.analyzeDependencies(projectPath),
        issues: await this.detectIssues(projectPath)
      };

      return analysis;
    } catch (error) {
      console.error(`Error analyzing ${projectName}:`, error.message);
      return null;
    }
  }

  async detectTechStack(projectPath) {
    const techStack = {
      languages: [],
      frameworks: [],
      tools: []
    };

    // Check for various config files
    const configFiles = {
      'package.json': 'Node.js/JavaScript',
      'requirements.txt': 'Python',
      'Gemfile': 'Ruby',
      'go.mod': 'Go',
      'Cargo.toml': 'Rust',
      'pom.xml': 'Java/Maven',
      'build.gradle': 'Java/Gradle'
    };

    for (const [file, tech] of Object.entries(configFiles)) {
      if (await fs.pathExists(path.join(projectPath, file))) {
        techStack.languages.push(tech);
      }
    }

    // Check package.json for frameworks
    const packageJsonPath = path.join(projectPath, 'package.json');
    if (await fs.pathExists(packageJsonPath)) {
      const packageJson = await fs.readJson(packageJsonPath);
      const allDeps = {
        ...packageJson.dependencies,
        ...packageJson.devDependencies
      };

      const frameworks = {
        'next': 'Next.js',
        'react': 'React',
        'vue': 'Vue.js',
        'angular': 'Angular',
        'express': 'Express',
        'fastify': 'Fastify',
        '@nestjs/core': 'NestJS',
        'svelte': 'Svelte'
      };

      for (const [dep, framework] of Object.entries(frameworks)) {
        if (allDeps[dep]) {
          techStack.frameworks.push(framework);
        }
      }

      // Detect tools
      if (packageJson.scripts) {
        if (packageJson.scripts.test) techStack.tools.push('Testing');
        if (packageJson.scripts.build) techStack.tools.push('Build');
        if (allDeps['typescript']) techStack.tools.push('TypeScript');
        if (allDeps['eslint']) techStack.tools.push('ESLint');
        if (allDeps['prettier']) techStack.tools.push('Prettier');
      }
    }

    return techStack;
  }

  async analyzeStructure(projectPath) {
    const structure = {
      directories: [],
      fileTypes: {},
      totalFiles: 0
    };

    const files = await glob('**/*', {
      cwd: projectPath,
      ignore: ['node_modules/**', '.git/**', 'dist/**', 'build/**', '.next/**'],
      nodir: false,
      dot: true
    });

    for (const file of files) {
      const fullPath = path.join(projectPath, file);
      const stat = await fs.stat(fullPath);

      if (stat.isDirectory()) {
        structure.directories.push(file);
      } else {
        structure.totalFiles++;
        const ext = path.extname(file) || 'no-extension';
        structure.fileTypes[ext] = (structure.fileTypes[ext] || 0) + 1;
      }
    }

    return structure;
  }

  async analyzeDependencies(projectPath) {
    const deps = {
      total: 0,
      outdated: [],
      production: [],
      development: []
    };

    const packageJsonPath = path.join(projectPath, 'package.json');
    if (await fs.pathExists(packageJsonPath)) {
      const packageJson = await fs.readJson(packageJsonPath);

      if (packageJson.dependencies) {
        deps.production = Object.keys(packageJson.dependencies);
        deps.total += deps.production.length;
      }

      if (packageJson.devDependencies) {
        deps.development = Object.keys(packageJson.devDependencies);
        deps.total += deps.development.length;
      }
    }

    const requirementsPath = path.join(projectPath, 'requirements.txt');
    if (await fs.pathExists(requirementsPath)) {
      const content = await fs.readFile(requirementsPath, 'utf-8');
      const lines = content.split('\n').filter(l => l.trim() && !l.startsWith('#'));
      deps.production = lines.map(l => l.split('==')[0].split('>=')[0].trim());
      deps.total = deps.production.length;
    }

    return deps;
  }

  async detectIssues(projectPath) {
    const issues = [];

    // Check for missing README
    if (!await fs.pathExists(path.join(projectPath, 'README.md'))) {
      issues.push({
        type: 'documentation',
        severity: 'medium',
        message: 'Missing README.md file'
      });
    }

    // Check for missing .gitignore
    if (!await fs.pathExists(path.join(projectPath, '.gitignore'))) {
      issues.push({
        type: 'configuration',
        severity: 'medium',
        message: 'Missing .gitignore file'
      });
    }

    // Check for package.json without lock file
    const packageJsonPath = path.join(projectPath, 'package.json');
    if (await fs.pathExists(packageJsonPath)) {
      const hasLock = await fs.pathExists(path.join(projectPath, 'package-lock.json')) ||
                      await fs.pathExists(path.join(projectPath, 'yarn.lock')) ||
                      await fs.pathExists(path.join(projectPath, 'pnpm-lock.yaml'));

      if (!hasLock) {
        issues.push({
          type: 'dependency',
          severity: 'low',
          message: 'No lock file found (package-lock.json, yarn.lock, or pnpm-lock.yaml)'
        });
      }
    }

    return issues;
  }

  async scanAll() {
    const repos = await this.findGitRepositories();
    const analyses = [];

    for (const repo of repos) {
      const analysis = await this.analyzeProject(repo);
      if (analysis) {
        analyses.push(analysis);
      }
    }

    return analyses;
  }
}
