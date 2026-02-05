import { simpleGit } from 'simple-git';
import fs from 'fs-extra';
import path from 'path';

export class GitHubSync {
  constructor(projectPath) {
    this.projectPath = projectPath;
    this.git = simpleGit(projectPath);
  }

  async checkGitStatus() {
    try {
      const isRepo = await this.git.checkIsRepo();
      if (!isRepo) {
        return { isRepo: false, message: 'Not a git repository' };
      }

      const status = await this.git.status();
      const remotes = await this.git.getRemotes(true);

      return {
        isRepo: true,
        branch: status.current,
        isDirty: !status.isClean(),
        ahead: status.ahead,
        behind: status.behind,
        modified: status.modified,
        created: status.created,
        deleted: status.deleted,
        remotes: remotes.map(r => ({
          name: r.name,
          url: r.refs.fetch
        }))
      };
    } catch (error) {
      return { isRepo: false, error: error.message };
    }
  }

  async syncToGitHub(commitMessage, options = {}) {
    const status = await this.checkGitStatus();

    if (!status.isRepo) {
      throw new Error('Not a git repository. Initialize git first.');
    }

    if (!status.isDirty && status.ahead === 0) {
      return { success: true, message: 'Nothing to sync - already up to date' };
    }

    try {
      // Add all changes
      await this.git.add('.');

      // Commit if there are changes
      if (status.isDirty) {
        const message = commitMessage || 'Update via Planning Agent';
        await this.git.commit(message);
      }

      // Push to remote if configured
      if (status.remotes.length > 0 && !options.skipPush) {
        const remoteName = options.remote || 'origin';
        const branch = status.branch;

        // Check if remote branch exists
        try {
          await this.git.push(remoteName, branch);
          return {
            success: true,
            message: `Successfully synced to ${remoteName}/${branch}`,
            commit: await this.getLastCommit()
          };
        } catch (pushError) {
          // If push fails, try setting upstream
          if (pushError.message.includes('no upstream branch')) {
            await this.git.push(['-u', remoteName, branch]);
            return {
              success: true,
              message: `Successfully synced to ${remoteName}/${branch} (set upstream)`,
              commit: await this.getLastCommit()
            };
          }
          throw pushError;
        }
      }

      return {
        success: true,
        message: 'Changes committed locally (no remote configured)',
        commit: await this.getLastCommit()
      };
    } catch (error) {
      return {
        success: false,
        error: error.message
      };
    }
  }

  async pullFromGitHub(options = {}) {
    const status = await this.checkGitStatus();

    if (!status.isRepo) {
      throw new Error('Not a git repository');
    }

    if (status.remotes.length === 0) {
      return { success: false, message: 'No remote configured' };
    }

    try {
      const remoteName = options.remote || 'origin';
      const branch = status.branch;

      await this.git.pull(remoteName, branch);

      return {
        success: true,
        message: `Successfully pulled from ${remoteName}/${branch}`
      };
    } catch (error) {
      return {
        success: false,
        error: error.message
      };
    }
  }

  async createGitHubRepo(repoName, options = {}) {
    // This would typically use GitHub API
    // For now, we'll create the git setup that can be pushed to GitHub

    const isRepo = await this.git.checkIsRepo();

    if (!isRepo) {
      await this.git.init();
      await this.git.add('.');
      await this.git.commit('Initial commit');
    }

    // Add remote
    const githubUrl = options.sshUrl
      ? `git@github.com:${options.username || 'user'}/${repoName}.git`
      : `https://github.com/${options.username || 'user'}/${repoName}.git`;

    try {
      await this.git.addRemote('origin', githubUrl);
    } catch (error) {
      if (!error.message.includes('already exists')) {
        throw error;
      }
    }

    return {
      success: true,
      message: `Git repository configured with remote: ${githubUrl}`,
      instructions: [
        '1. Create a new repository on GitHub: https://github.com/new',
        `2. Use the repository name: ${repoName}`,
        '3. Do not initialize with README, .gitignore, or license',
        `4. Run: cd ${this.projectPath} && git push -u origin main`
      ]
    };
  }

  async getLastCommit() {
    const log = await this.git.log({ maxCount: 1 });
    if (log.latest) {
      return {
        hash: log.latest.hash.substring(0, 7),
        message: log.latest.message,
        author: log.latest.author_name,
        date: log.latest.date
      };
    }
    return null;
  }

  async getBranchInfo() {
    const branches = await this.git.branch();
    return {
      current: branches.current,
      all: branches.all,
      branches: branches.branches
    };
  }

  async createBranch(branchName) {
    await this.git.checkoutLocalBranch(branchName);
    return {
      success: true,
      message: `Created and switched to branch: ${branchName}`
    };
  }

  async switchBranch(branchName) {
    await this.git.checkout(branchName);
    return {
      success: true,
      message: `Switched to branch: ${branchName}`
    };
  }

  async getCommitHistory(limit = 10) {
    const log = await this.git.log({ maxCount: limit });
    return log.all.map(commit => ({
      hash: commit.hash.substring(0, 7),
      message: commit.message,
      author: commit.author_name,
      date: commit.date
    }));
  }

  async getDiff(options = {}) {
    const diff = await this.git.diff(options.cached ? ['--cached'] : []);
    return diff;
  }

  static async cloneRepository(repoUrl, targetPath, options = {}) {
    const git = simpleGit();

    try {
      await git.clone(repoUrl, targetPath, options.cloneOptions || []);
      return {
        success: true,
        message: `Successfully cloned ${repoUrl} to ${targetPath}`,
        path: targetPath
      };
    } catch (error) {
      return {
        success: false,
        error: error.message
      };
    }
  }

  async autoSync(options = {}) {
    // Automatic sync with smart commit messages
    const status = await this.checkGitStatus();

    if (!status.isDirty && status.ahead === 0) {
      return { success: true, message: 'Already up to date' };
    }

    // Generate smart commit message based on changes
    const commitMessage = await this.generateSmartCommitMessage(status);

    return await this.syncToGitHub(commitMessage, options);
  }

  async generateSmartCommitMessage(status) {
    const changes = {
      added: status.created.length,
      modified: status.modified.length,
      deleted: status.deleted.length
    };

    const parts = [];
    if (changes.added > 0) parts.push(`Add ${changes.added} file(s)`);
    if (changes.modified > 0) parts.push(`Update ${changes.modified} file(s)`);
    if (changes.deleted > 0) parts.push(`Delete ${changes.deleted} file(s)`);

    const summary = parts.join(', ');

    return `${summary}\n\nAuto-synced by Planning Agent`;
  }
}
