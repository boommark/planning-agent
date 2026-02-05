export class RecommendationEngine {
  constructor(resourceManager) {
    this.resourceManager = resourceManager;
  }

  async generateRecommendations(projectAnalysis) {
    const recommendations = [];

    // Analyze based on tech stack
    recommendations.push(...this.analyzeTechStack(projectAnalysis));

    // Analyze based on project structure
    recommendations.push(...this.analyzeStructure(projectAnalysis));

    // Analyze based on dependencies
    recommendations.push(...this.analyzeDependencies(projectAnalysis));

    // Analyze based on detected issues
    recommendations.push(...this.analyzeIssues(projectAnalysis));

    // Match with resources
    recommendations.push(...await this.matchResources(projectAnalysis));

    return this.prioritizeRecommendations(recommendations);
  }

  analyzeTechStack(analysis) {
    const recommendations = [];
    const { techStack } = analysis;

    // Next.js specific recommendations
    if (techStack.frameworks.includes('Next.js')) {
      if (!techStack.tools.includes('TypeScript')) {
        recommendations.push({
          category: 'enhancement',
          priority: 'high',
          title: 'Consider migrating to TypeScript',
          description: 'TypeScript provides better type safety and developer experience for Next.js projects',
          effort: 'medium',
          impact: 'high'
        });
      }

      recommendations.push({
        category: 'enhancement',
        priority: 'medium',
        title: 'Implement Next.js App Router features',
        description: 'Consider using Server Components, Streaming, and other App Router features for better performance',
        effort: 'medium',
        impact: 'high'
      });
    }

    // Python specific recommendations
    if (techStack.languages.includes('Python')) {
      recommendations.push({
        category: 'enhancement',
        priority: 'medium',
        title: 'Add type hints and mypy',
        description: 'Improve code quality with type annotations and static type checking',
        effort: 'low',
        impact: 'medium'
      });

      recommendations.push({
        category: 'tooling',
        priority: 'medium',
        title: 'Set up virtual environment management',
        description: 'Use Poetry or pipenv for better dependency management',
        effort: 'low',
        impact: 'medium'
      });
    }

    // General testing recommendations
    if (!techStack.tools.includes('Testing')) {
      recommendations.push({
        category: 'quality',
        priority: 'high',
        title: 'Add automated testing',
        description: 'Implement unit and integration tests to ensure code quality',
        effort: 'high',
        impact: 'high'
      });
    }

    return recommendations;
  }

  analyzeStructure(analysis) {
    const recommendations = [];
    const { structure } = analysis;

    // Check for documentation
    const hasDocs = structure.directories.some(d => d.includes('docs') || d.includes('documentation'));
    if (!hasDocs) {
      recommendations.push({
        category: 'documentation',
        priority: 'medium',
        title: 'Create documentation directory',
        description: 'Add a docs/ folder with architecture, setup, and API documentation',
        effort: 'low',
        impact: 'medium'
      });
    }

    // Check for tests
    const hasTests = structure.directories.some(d =>
      d.includes('test') || d.includes('__tests__') || d.includes('spec')
    );
    if (!hasTests) {
      recommendations.push({
        category: 'quality',
        priority: 'high',
        title: 'Add test directory structure',
        description: 'Create organized test directories with unit, integration, and e2e tests',
        effort: 'low',
        impact: 'high'
      });
    }

    return recommendations;
  }

  analyzeDependencies(analysis) {
    const recommendations = [];
    const { dependencies } = analysis;

    if (dependencies.total > 50) {
      recommendations.push({
        category: 'maintenance',
        priority: 'medium',
        title: 'Review and reduce dependencies',
        description: `Project has ${dependencies.total} dependencies. Consider auditing and removing unused packages`,
        effort: 'medium',
        impact: 'medium'
      });
    }

    if (dependencies.total > 0) {
      recommendations.push({
        category: 'security',
        priority: 'high',
        title: 'Set up dependency security scanning',
        description: 'Add automated security scanning with tools like Dependabot or Snyk',
        effort: 'low',
        impact: 'high'
      });
    }

    return recommendations;
  }

  analyzeIssues(analysis) {
    const recommendations = [];

    for (const issue of analysis.issues) {
      recommendations.push({
        category: 'fix',
        priority: issue.severity,
        title: `Fix: ${issue.message}`,
        description: `Address ${issue.type} issue`,
        effort: 'low',
        impact: issue.severity
      });
    }

    return recommendations;
  }

  async matchResources(analysis) {
    const recommendations = [];
    const resources = await this.resourceManager.listResources();

    // Match resources based on tech stack
    const techKeywords = [
      ...analysis.techStack.languages,
      ...analysis.techStack.frameworks,
      ...analysis.techStack.tools
    ].map(t => t.toLowerCase());

    for (const resource of resources) {
      const resourceText = `${resource.title} ${resource.tags.join(' ')}`.toLowerCase();

      const isRelevant = techKeywords.some(keyword =>
        resourceText.includes(keyword.toLowerCase())
      );

      if (isRelevant) {
        recommendations.push({
          category: 'learning',
          priority: 'low',
          title: `Explore: ${resource.title}`,
          description: `Relevant resource for your tech stack`,
          url: resource.url,
          effort: 'low',
          impact: 'low'
        });
      }
    }

    return recommendations;
  }

  prioritizeRecommendations(recommendations) {
    const priorityOrder = { high: 3, medium: 2, low: 1 };
    const impactOrder = { high: 3, medium: 2, low: 1 };

    return recommendations.sort((a, b) => {
      const aPriority = priorityOrder[a.priority] || 0;
      const bPriority = priorityOrder[b.priority] || 0;

      if (aPriority !== bPriority) {
        return bPriority - aPriority;
      }

      const aImpact = impactOrder[a.impact] || 0;
      const bImpact = impactOrder[b.impact] || 0;

      return bImpact - aImpact;
    });
  }

  async generateProjectIdeas(allAnalyses) {
    const ideas = [];

    // Identify gaps in tech stack coverage
    const allTechs = new Set();
    allAnalyses.forEach(a => {
      a.techStack.frameworks.forEach(f => allTechs.add(f));
    });

    // Suggest complementary projects
    if (!allTechs.has('API')) {
      ideas.push({
        title: 'Build a unified API gateway',
        description: 'Create a centralized API that aggregates data from all your projects',
        techStack: ['Node.js', 'Express', 'GraphQL'],
        complexity: 'medium',
        value: 'high'
      });
    }

    if (!allTechs.has('Mobile')) {
      ideas.push({
        title: 'Create a mobile companion app',
        description: 'Build a mobile app using React Native to complement your web projects',
        techStack: ['React Native', 'TypeScript'],
        complexity: 'high',
        value: 'high'
      });
    }

    // Analytics project
    ideas.push({
      title: 'Build a project analytics dashboard',
      description: 'Create a dashboard to monitor and analyze metrics from all your GitHub projects',
      techStack: ['Next.js', 'GitHub API', 'Chart.js'],
      complexity: 'medium',
      value: 'medium'
    });

    // Automation project
    ideas.push({
      title: 'Create a CI/CD automation suite',
      description: 'Build automated workflows for testing, building, and deploying your projects',
      techStack: ['GitHub Actions', 'Docker', 'Node.js'],
      complexity: 'medium',
      value: 'high'
    });

    return ideas;
  }
}
