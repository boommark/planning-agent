import fs from 'fs-extra';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export class ResourceManager {
  constructor() {
    this.resourcesPath = path.join(__dirname, '../config/resources.json');
  }

  async loadResources() {
    try {
      return await fs.readJson(this.resourcesPath);
    } catch (error) {
      console.error('Error loading resources:', error.message);
      return { resources: [], categories: {}, lastUpdated: null };
    }
  }

  async saveResources(data) {
    data.lastUpdated = new Date().toISOString();
    await fs.writeJson(this.resourcesPath, data, { spaces: 2 });
  }

  async addResource(url, title, category = 'general', tags = []) {
    const data = await this.loadResources();

    const resource = {
      id: Date.now().toString(),
      url,
      title,
      category,
      tags,
      addedAt: new Date().toISOString()
    };

    data.resources.push(resource);

    if (!data.categories[category]) {
      data.categories[category] = [];
    }
    data.categories[category].push(resource.id);

    await this.saveResources(data);
    return resource;
  }

  async listResources(category = null) {
    const data = await this.loadResources();

    if (category) {
      return data.resources.filter(r => r.category === category);
    }

    return data.resources;
  }

  async removeResource(id) {
    const data = await this.loadResources();
    const index = data.resources.findIndex(r => r.id === id);

    if (index === -1) {
      throw new Error('Resource not found');
    }

    const resource = data.resources[index];
    data.resources.splice(index, 1);

    // Remove from category
    if (data.categories[resource.category]) {
      const catIndex = data.categories[resource.category].indexOf(id);
      if (catIndex > -1) {
        data.categories[resource.category].splice(catIndex, 1);
      }
    }

    await this.saveResources(data);
    return resource;
  }

  async searchResources(query) {
    const data = await this.loadResources();
    const lowerQuery = query.toLowerCase();

    return data.resources.filter(r =>
      r.title.toLowerCase().includes(lowerQuery) ||
      r.url.toLowerCase().includes(lowerQuery) ||
      r.tags.some(tag => tag.toLowerCase().includes(lowerQuery))
    );
  }
}
