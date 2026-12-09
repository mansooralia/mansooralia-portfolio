import type { ContentRepository } from './contentRepository'

/**
 * Deliberate extension point only. No MongoDB connection is simulated here.
 * Implement this interface in a trusted Node/Express or serverless API when migrating.
 */
export class MongoContentRepository implements ContentRepository {
  async list(): Promise<never> { throw new Error('MongoDB adapter is not configured. Implement a server-side API first.') }
  async save(): Promise<never> { throw new Error('MongoDB adapter is not configured.') }
  async remove(): Promise<never> { throw new Error('MongoDB adapter is not configured.') }
}
