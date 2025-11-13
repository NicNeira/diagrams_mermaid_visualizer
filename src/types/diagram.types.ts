/**
 * Represents a Mermaid diagram stored in the application
 */
export interface Diagram {
  /** Unique identifier for the diagram */
  id: string;
  
  /** User-friendly title for the diagram */
  title: string;
  
  /** Mermaid diagram code/content */
  content: string;
  
  /** Timestamp when the diagram was created (milliseconds since epoch) */
  createdAt: number;
  
  /** Timestamp when the diagram was last updated (milliseconds since epoch) */
  updatedAt: number;
}

/**
 * Result type for operations that may fail
 */
export interface StorageResult<T> {
  success: boolean;
  data?: T;
  error?: string;
}

/**
 * Storage statistics
 */
export interface StorageStats {
  totalDiagrams: number;
  storageUsed: number; // in bytes
  lastModified?: number;
}
