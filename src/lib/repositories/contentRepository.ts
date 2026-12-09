import type { ContentRecord } from '../../types/content'

export interface ContentRepository {
  list(collectionName: string, publishedOnly?: boolean): Promise<ContentRecord[]>
  save(collectionName: string, record: ContentRecord): Promise<void>
  remove(collectionName: string, id: string): Promise<void>
}
