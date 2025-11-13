import type { Diagram, StorageResult, StorageStats } from '@/types/diagram.types';

/**
 * Local storage key for storing diagrams
 */
const STORAGE_KEY = 'mermaid_diagrams';

/**
 * Service for managing diagram persistence in localStorage
 */
export class StorageService {
  /**
   * Retrieve all diagrams from localStorage
   */
  static getAll(): StorageResult<Diagram[]> {
    try {
      const data = localStorage.getItem(STORAGE_KEY);
      
      if (!data) {
        return {
          success: true,
          data: [],
        };
      }

      const diagrams = JSON.parse(data) as Diagram[];
      
      // Validate data structure
      if (!Array.isArray(diagrams)) {
        throw new Error('Invalid data format in storage');
      }

      return {
        success: true,
        data: diagrams,
      };
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Failed to retrieve diagrams',
      };
    }
  }

  /**
   * Get a single diagram by ID
   */
  static load(id: string): StorageResult<Diagram> {
    try {
      const result = this.getAll();
      
      if (!result.success || !result.data) {
        return {
          success: false,
          error: result.error || 'Failed to load diagrams',
        };
      }

      const diagram = result.data.find((d) => d.id === id);

      if (!diagram) {
        return {
          success: false,
          error: `Diagram with id "${id}" not found`,
        };
      }

      return {
        success: true,
        data: diagram,
      };
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Failed to load diagram',
      };
    }
  }

  /**
   * Save a diagram (create or update)
   */
  static save(diagram: Diagram): StorageResult<Diagram> {
    try {
      const result = this.getAll();
      
      if (!result.success) {
        return {
          success: false,
          error: result.error,
        };
      }

      const diagrams = result.data || [];
      const existingIndex = diagrams.findIndex((d) => d.id === diagram.id);

      if (existingIndex >= 0) {
        // Update existing diagram
        diagrams[existingIndex] = {
          ...diagram,
          updatedAt: Date.now(),
        };
      } else {
        // Add new diagram
        diagrams.push({
          ...diagram,
          createdAt: diagram.createdAt || Date.now(),
          updatedAt: Date.now(),
        });
      }

      localStorage.setItem(STORAGE_KEY, JSON.stringify(diagrams));

      return {
        success: true,
        data: diagrams[existingIndex >= 0 ? existingIndex : diagrams.length - 1],
      };
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Failed to save diagram',
      };
    }
  }

  /**
   * Delete a diagram by ID
   */
  static delete(id: string): StorageResult<boolean> {
    try {
      const result = this.getAll();
      
      if (!result.success || !result.data) {
        return {
          success: false,
          error: result.error || 'Failed to load diagrams',
        };
      }

      const diagrams = result.data;
      const filteredDiagrams = diagrams.filter((d) => d.id !== id);

      if (filteredDiagrams.length === diagrams.length) {
        return {
          success: false,
          error: `Diagram with id "${id}" not found`,
        };
      }

      localStorage.setItem(STORAGE_KEY, JSON.stringify(filteredDiagrams));

      return {
        success: true,
        data: true,
      };
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Failed to delete diagram',
      };
    }
  }

  /**
   * Delete all diagrams
   */
  static deleteAll(): StorageResult<boolean> {
    try {
      localStorage.removeItem(STORAGE_KEY);
      return {
        success: true,
        data: true,
      };
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Failed to clear storage',
      };
    }
  }

  /**
   * Get storage statistics
   */
  static getStats(): StorageResult<StorageStats> {
    try {
      const result = this.getAll();
      
      if (!result.success || !result.data) {
        return {
          success: false,
          error: result.error || 'Failed to get stats',
        };
      }

      const diagrams = result.data;
      const data = localStorage.getItem(STORAGE_KEY);
      const storageUsed = new Blob([data || '']).size;

      const lastModified = diagrams.length > 0
        ? Math.max(...diagrams.map((d) => d.updatedAt))
        : undefined;

      return {
        success: true,
        data: {
          totalDiagrams: diagrams.length,
          storageUsed,
          lastModified,
        },
      };
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Failed to get stats',
      };
    }
  }

  /**
   * Generate a unique ID for a new diagram
   */
  static generateId(): string {
    return `diagram-${Date.now()}-${Math.random().toString(36).substring(2, 9)}`;
  }

  /**
   * Export all diagrams as JSON
   */
  static exportData(): StorageResult<string> {
    try {
      const result = this.getAll();
      
      if (!result.success || !result.data) {
        return {
          success: false,
          error: result.error || 'Failed to export data',
        };
      }

      const jsonData = JSON.stringify(result.data, null, 2);

      return {
        success: true,
        data: jsonData,
      };
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Failed to export data',
      };
    }
  }

  /**
   * Import diagrams from JSON
   */
  static importData(jsonData: string): StorageResult<Diagram[]> {
    try {
      const diagrams = JSON.parse(jsonData) as Diagram[];

      if (!Array.isArray(diagrams)) {
        return {
          success: false,
          error: 'Invalid data format: expected an array',
        };
      }

      // Validate each diagram
      for (const diagram of diagrams) {
        if (!diagram.id || !diagram.title || !diagram.content) {
          return {
            success: false,
            error: 'Invalid diagram format: missing required fields',
          };
        }
      }

      localStorage.setItem(STORAGE_KEY, JSON.stringify(diagrams));

      return {
        success: true,
        data: diagrams,
      };
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Failed to import data',
      };
    }
  }
}
