#!/usr/bin/env node

import { Command } from 'commander';
import inquirer from 'inquirer';
import chalk from 'chalk';
import path from 'path';
import { fileURLToPath } from 'url';
import fs from 'fs-extra';

import { ResourceManager } from './managers/ResourceManager.js';
import { ProjectScanner } from './scanners/ProjectScanner.js';
import { RecommendationEngine } from './engines/RecommendationEngine.js';
import { ProjectGenerator } from './generators/ProjectGenerator.js';
import { GitHubSync } from './integrations/GitHubSync.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const program = new Command();
const rootDir = path.join(__dirname, '../..');

// Initialize managers
const resourceManager = new ResourceManager();
const projectScanner = new ProjectScanner(rootDir);
const recommendationEngine = new RecommendationEngine(resourceManager);
const projectGenerator = new ProjectGenerator(rootDir);

program
  .name('planning-agent')
  .description('AI-powered planning agent for GitHub project analysis and enhancement')
  .version('1.0.0');

// Resource management commands
program
  .command('resource:add')
  .description('Add a new resource link')
  .action(async () => {
    const answers = await inquirer.prompt([
      {
        type: 'input',
        name: 'url',
        message: 'Resource URL:',
        validate: (input) => input.length > 0 || 'URL is required'
      },
      {
        type: 'input',
        name: 'title',
        message: 'Resource Title:',
        validate: (input) => input.length > 0 || 'Title is required'
      },
      {
        type: 'list',
        name: 'category',
        message: 'Category:',
        choices: ['documentation', 'tutorials', 'tools', 'libraries', 'inspiration', 'best-practices', 'general']
      },
      {
        type: 'input',
        name: 'tags',
        message: 'Tags (comma-separated):'
      }
    ]);

    const tags = answers.tags ? answers.tags.split(',').map(t => t.trim()) : [];
    const resource = await resourceManager.addResource(
      answers.url,
      answers.title,
      answers.category,
      tags
    );

    console.log(chalk.green('\n✓ Resource added successfully!'));
    console.log(chalk.gray(`  ID: ${resource.id}`));
    console.log(chalk.gray(`  Title: ${resource.title}`));
    console.log(chalk.gray(`  Category: ${resource.category}`));
  });

program
  .command('resource:list')
  .description('List all resources')
  .option('-c, --category <category>', 'Filter by category')
  .action(async (options) => {
    const resources = await resourceManager.listResources(options.category);

    if (resources.length === 0) {
      console.log(chalk.yellow('\nNo resources found.'));
      return;
    }

    console.log(chalk.bold(`\n📚 Resources (${resources.length}):\n`));

    resources.forEach((resource, index) => {
      console.log(chalk.cyan(`${index + 1}. ${resource.title}`));
      console.log(chalk.gray(`   ${resource.url}`));
      console.log(chalk.gray(`   Category: ${resource.category} | Tags: ${resource.tags.join(', ')}`));
      console.log();
    });
  });

program
  .command('resource:search')
  .description('Search resources')
  .argument('<query>', 'Search query')
  .action(async (query) => {
    const resources = await resourceManager.searchResources(query);

    if (resources.length === 0) {
      console.log(chalk.yellow(`\nNo resources found matching "${query}".`));
      return;
    }

    console.log(chalk.bold(`\n🔍 Found ${resources.length} resource(s):\n`));

    resources.forEach((resource, index) => {
      console.log(chalk.cyan(`${index + 1}. ${resource.title}`));
      console.log(chalk.gray(`   ${resource.url}`));
      console.log();
    });
  });

// Project scanning commands
program
  .command('scan')
  .description('Scan all GitHub projects in the current directory')
  .action(async () => {
    console.log(chalk.bold('\n🔍 Scanning projects...\n'));

    const analyses = await projectScanner.scanAll();

    if (analyses.length === 0) {
      console.log(chalk.yellow('No Git repositories found.'));
      return;
    }

    console.log(chalk.green(`✓ Found ${analyses.length} project(s):\n`));

    for (const analysis of analyses) {
      console.log(chalk.bold.cyan(`📁 ${analysis.name}`));
      console.log(chalk.gray(`   Path: ${analysis.path}`));
      console.log(chalk.gray(`   Branch: ${analysis.git.branch}`));

      if (analysis.git.remotes.length > 0) {
        console.log(chalk.gray(`   Remote: ${analysis.git.remotes[0].url}`));
      }

      console.log(chalk.gray(`   Languages: ${analysis.techStack.languages.join(', ') || 'None detected'}`));
      console.log(chalk.gray(`   Frameworks: ${analysis.techStack.frameworks.join(', ') || 'None detected'}`));
      console.log(chalk.gray(`   Files: ${analysis.structure.totalFiles}`));

      if (analysis.issues.length > 0) {
        console.log(chalk.yellow(`   ⚠️  ${analysis.issues.length} issue(s) detected`));
      }

      console.log();
    }

    // Save analysis results
    const resultsPath = path.join(__dirname, '../results/scan-results.json');
    await fs.ensureDir(path.dirname(resultsPath));
    await fs.writeJson(resultsPath, analyses, { spaces: 2 });
    console.log(chalk.gray(`Results saved to: ${resultsPath}\n`));
  });

program
  .command('scan:project')
  .description('Scan a specific project')
  .argument('<path>', 'Project path')
  .action(async (projectPath) => {
    const fullPath = path.resolve(projectPath);

    console.log(chalk.bold(`\n🔍 Scanning ${fullPath}...\n`));

    const analysis = await projectScanner.analyzeProject(fullPath);

    if (!analysis) {
      console.log(chalk.red('Failed to analyze project.'));
      return;
    }

    console.log(chalk.bold.cyan(`📁 ${analysis.name}\n`));

    console.log(chalk.bold('Git Information:'));
    console.log(chalk.gray(`  Branch: ${analysis.git.branch}`));
    console.log(chalk.gray(`  Status: ${analysis.git.isDirty ? 'Modified' : 'Clean'}`));
    if (analysis.git.remotes.length > 0) {
      console.log(chalk.gray(`  Remote: ${analysis.git.remotes[0].url}`));
    }

    console.log(chalk.bold('\nTech Stack:'));
    console.log(chalk.gray(`  Languages: ${analysis.techStack.languages.join(', ') || 'None'}`));
    console.log(chalk.gray(`  Frameworks: ${analysis.techStack.frameworks.join(', ') || 'None'}`));
    console.log(chalk.gray(`  Tools: ${analysis.techStack.tools.join(', ') || 'None'}`));

    console.log(chalk.bold('\nStructure:'));
    console.log(chalk.gray(`  Total Files: ${analysis.structure.totalFiles}`));
    console.log(chalk.gray(`  Directories: ${analysis.structure.directories.length}`));

    console.log(chalk.bold('\nDependencies:'));
    console.log(chalk.gray(`  Total: ${analysis.dependencies.total}`));
    console.log(chalk.gray(`  Production: ${analysis.dependencies.production.length}`));
    console.log(chalk.gray(`  Development: ${analysis.dependencies.development.length}`));

    if (analysis.issues.length > 0) {
      console.log(chalk.bold.yellow('\n⚠️  Issues:'));
      analysis.issues.forEach(issue => {
        console.log(chalk.yellow(`  [${issue.severity}] ${issue.message}`));
      });
    }

    console.log();
  });

// Recommendation commands
program
  .command('recommend')
  .description('Get recommendations for all projects')
  .action(async () => {
    console.log(chalk.bold('\n💡 Generating recommendations...\n'));

    const analyses = await projectScanner.scanAll();

    if (analyses.length === 0) {
      console.log(chalk.yellow('No projects found to analyze.'));
      return;
    }

    for (const analysis of analyses) {
      console.log(chalk.bold.cyan(`📁 ${analysis.name}`));

      const recommendations = await recommendationEngine.generateRecommendations(analysis);

      if (recommendations.length === 0) {
        console.log(chalk.gray('  No recommendations at this time.\n'));
        continue;
      }

      const priorityColors = {
        high: chalk.red,
        medium: chalk.yellow,
        low: chalk.blue
      };

      recommendations.forEach((rec, index) => {
        const colorFn = priorityColors[rec.priority] || chalk.white;
        console.log(colorFn(`  ${index + 1}. [${rec.priority.toUpperCase()}] ${rec.title}`));
        console.log(chalk.gray(`     ${rec.description}`));
        console.log(chalk.gray(`     Effort: ${rec.effort} | Impact: ${rec.impact}`));
        if (rec.url) {
          console.log(chalk.gray(`     Link: ${rec.url}`));
        }
      });

      console.log();
    }

    // Generate project ideas
    console.log(chalk.bold.magenta('🚀 New Project Ideas:\n'));
    const ideas = await recommendationEngine.generateProjectIdeas(analyses);

    ideas.forEach((idea, index) => {
      console.log(chalk.magenta(`${index + 1}. ${idea.title}`));
      console.log(chalk.gray(`   ${idea.description}`));
      console.log(chalk.gray(`   Tech Stack: ${idea.techStack.join(', ')}`));
      console.log(chalk.gray(`   Complexity: ${idea.complexity} | Value: ${idea.value}`));
      console.log();
    });
  });

program
  .command('recommend:project')
  .description('Get recommendations for a specific project')
  .argument('<path>', 'Project path')
  .action(async (projectPath) => {
    const fullPath = path.resolve(projectPath);

    console.log(chalk.bold(`\n💡 Analyzing ${fullPath}...\n`));

    const analysis = await projectScanner.analyzeProject(fullPath);

    if (!analysis) {
      console.log(chalk.red('Failed to analyze project.'));
      return;
    }

    const recommendations = await recommendationEngine.generateRecommendations(analysis);

    if (recommendations.length === 0) {
      console.log(chalk.gray('No recommendations at this time.'));
      return;
    }

    console.log(chalk.bold(`📋 Recommendations for ${analysis.name}:\n`));

    const priorityColors = {
      high: chalk.red,
      medium: chalk.yellow,
      low: chalk.blue
    };

    recommendations.forEach((rec, index) => {
      const colorFn = priorityColors[rec.priority] || chalk.white;
      console.log(colorFn(`${index + 1}. [${rec.priority.toUpperCase()}] ${rec.title}`));
      console.log(chalk.gray(`   ${rec.description}`));
      console.log(chalk.gray(`   Category: ${rec.category}`));
      console.log(chalk.gray(`   Effort: ${rec.effort} | Impact: ${rec.impact}`));
      if (rec.url) {
        console.log(chalk.gray(`   Link: ${rec.url}`));
      }
      console.log();
    });
  });

// Project creation commands
program
  .command('create')
  .description('Create a new project')
  .action(async () => {
    const templates = projectGenerator.getAvailableTemplates();

    const answers = await inquirer.prompt([
      {
        type: 'input',
        name: 'name',
        message: 'Project name:',
        validate: (input) => {
          if (input.length === 0) return 'Project name is required';
          if (!/^[a-z0-9-_]+$/.test(input)) return 'Use lowercase letters, numbers, hyphens, and underscores only';
          return true;
        }
      },
      {
        type: 'list',
        name: 'template',
        message: 'Select project template:',
        choices: templates.map(t => ({
          name: `${t.name} - ${t.description}`,
          value: t.name
        }))
      },
      {
        type: 'input',
        name: 'description',
        message: 'Project description (optional):'
      },
      {
        type: 'confirm',
        name: 'initGit',
        message: 'Initialize Git repository?',
        default: true
      },
      {
        type: 'input',
        name: 'githubUsername',
        message: 'GitHub username (for remote setup, optional):',
        when: (answers) => answers.initGit
      }
    ]);

    console.log(chalk.bold('\n🚀 Creating project...\n'));

    const options = {
      description: answers.description,
      initGit: answers.initGit,
      username: answers.githubUsername
    };

    if (answers.githubUsername) {
      options.githubRepo = `git@github.com:${answers.githubUsername}/${answers.name}.git`;
    }

    try {
      const projectPath = await projectGenerator.createProject(
        answers.name,
        answers.template,
        options
      );

      console.log(chalk.green('✓ Project created successfully!\n'));
      console.log(chalk.bold(`📁 ${projectPath}\n`));

      if (answers.initGit) {
        const githubSync = new GitHubSync(projectPath);
        const status = await githubSync.checkGitStatus();

        console.log(chalk.bold('Git Information:'));
        console.log(chalk.gray(`  Initialized: Yes`));
        console.log(chalk.gray(`  Branch: ${status.branch}`));

        if (answers.githubUsername) {
          console.log(chalk.bold('\n📝 Next Steps:'));
          console.log(chalk.gray(`  1. Create repository on GitHub: https://github.com/new`));
          console.log(chalk.gray(`  2. Use repository name: ${answers.name}`));
          console.log(chalk.gray(`  3. Push to GitHub:`));
          console.log(chalk.cyan(`     cd ${answers.name} && git push -u origin main`));
        }
      }

      console.log(chalk.bold('\n🎉 Happy coding!\n'));
    } catch (error) {
      console.log(chalk.red(`\n✗ Error: ${error.message}\n`));
    }
  });

// GitHub sync commands
program
  .command('sync')
  .description('Sync a project with GitHub')
  .argument('<path>', 'Project path')
  .option('-m, --message <message>', 'Commit message')
  .option('--auto', 'Auto-generate commit message')
  .action(async (projectPath, options) => {
    const fullPath = path.resolve(projectPath);
    const githubSync = new GitHubSync(fullPath);

    console.log(chalk.bold('\n🔄 Syncing with GitHub...\n'));

    try {
      const result = options.auto
        ? await githubSync.autoSync()
        : await githubSync.syncToGitHub(options.message);

      if (result.success) {
        console.log(chalk.green(`✓ ${result.message}`));
        if (result.commit) {
          console.log(chalk.gray(`  Commit: ${result.commit.hash} - ${result.commit.message}`));
        }
      } else {
        console.log(chalk.red(`✗ ${result.error || result.message}`));
      }
    } catch (error) {
      console.log(chalk.red(`✗ Error: ${error.message}`));
    }

    console.log();
  });

program
  .command('sync:all')
  .description('Sync all projects with GitHub')
  .option('--auto', 'Auto-generate commit messages')
  .action(async (options) => {
    console.log(chalk.bold('\n🔄 Syncing all projects...\n'));

    const repos = await projectScanner.findGitRepositories();

    for (const repo of repos) {
      const repoName = path.basename(repo);
      console.log(chalk.cyan(`Syncing ${repoName}...`));

      const githubSync = new GitHubSync(repo);

      try {
        const result = options.auto
          ? await githubSync.autoSync()
          : await githubSync.syncToGitHub(`Update ${repoName}`);

        if (result.success) {
          console.log(chalk.green(`  ✓ ${result.message}`));
        } else {
          console.log(chalk.yellow(`  ⊘ ${result.message || result.error}`));
        }
      } catch (error) {
        console.log(chalk.red(`  ✗ Error: ${error.message}`));
      }

      console.log();
    }
  });

// Interactive mode
program
  .command('interactive')
  .alias('i')
  .description('Start interactive mode')
  .action(async () => {
    let running = true;

    while (running) {
      const { action } = await inquirer.prompt([
        {
          type: 'list',
          name: 'action',
          message: 'What would you like to do?',
          choices: [
            { name: '📚 Manage Resources', value: 'resources' },
            { name: '🔍 Scan Projects', value: 'scan' },
            { name: '💡 Get Recommendations', value: 'recommend' },
            { name: '🚀 Create New Project', value: 'create' },
            { name: '🔄 Sync with GitHub', value: 'sync' },
            { name: '❌ Exit', value: 'exit' }
          ]
        }
      ]);

      switch (action) {
        case 'resources':
          const { resourceAction } = await inquirer.prompt([
            {
              type: 'list',
              name: 'resourceAction',
              message: 'Resource action:',
              choices: ['Add Resource', 'List Resources', 'Search Resources', 'Back']
            }
          ]);

          if (resourceAction === 'Add Resource') {
            await program.commands.find(cmd => cmd.name() === 'resource:add')._actionHandler();
          } else if (resourceAction === 'List Resources') {
            await program.commands.find(cmd => cmd.name() === 'resource:list')._actionHandler({});
          } else if (resourceAction === 'Search Resources') {
            const { query } = await inquirer.prompt([
              { type: 'input', name: 'query', message: 'Search query:' }
            ]);
            await resourceManager.searchResources(query);
          }
          break;

        case 'scan':
          await program.commands.find(cmd => cmd.name() === 'scan')._actionHandler();
          break;

        case 'recommend':
          await program.commands.find(cmd => cmd.name() === 'recommend')._actionHandler();
          break;

        case 'create':
          await program.commands.find(cmd => cmd.name() === 'create')._actionHandler();
          break;

        case 'sync':
          const repos = await projectScanner.findGitRepositories();
          if (repos.length === 0) {
            console.log(chalk.yellow('\nNo Git repositories found.\n'));
            break;
          }

          const { repo } = await inquirer.prompt([
            {
              type: 'list',
              name: 'repo',
              message: 'Select project to sync:',
              choices: repos.map(r => ({ name: path.basename(r), value: r }))
            }
          ]);

          const githubSync = new GitHubSync(repo);
          const result = await githubSync.autoSync();

          if (result.success) {
            console.log(chalk.green(`\n✓ ${result.message}\n`));
          } else {
            console.log(chalk.yellow(`\n⊘ ${result.message || result.error}\n`));
          }
          break;

        case 'exit':
          running = false;
          console.log(chalk.bold('\n👋 Goodbye!\n'));
          break;
      }

      if (running && action !== 'exit') {
        await inquirer.prompt([
          {
            type: 'input',
            name: 'continue',
            message: 'Press Enter to continue...'
          }
        ]);
      }
    }
  });

// If no command provided, show help
if (process.argv.length === 2) {
  program.outputHelp();
  console.log(chalk.bold('\n💡 Quick Start:\n'));
  console.log(chalk.cyan('  planning-agent interactive') + chalk.gray(' - Start interactive mode'));
  console.log(chalk.cyan('  planning-agent scan') + chalk.gray('        - Scan all projects'));
  console.log(chalk.cyan('  planning-agent recommend') + chalk.gray('   - Get recommendations'));
  console.log(chalk.cyan('  planning-agent create') + chalk.gray('      - Create new project\n'));
}

program.parse();
