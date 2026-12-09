import { collection, deleteDoc, doc, getDocs, orderBy, query, setDoc, where } from 'firebase/firestore'
import { db } from '../firebase'
import type { ContentRecord } from '../../types/content'
import type { ContentRepository } from './contentRepository'

export class FirebaseContentRepository implements ContentRepository {
  private database() {
    if (!db) throw new Error('Firebase is not configured. Add the VITE_FIREBASE_* values to .env.local.')
    return db
  }
  async list(collectionName: string, publishedOnly = true) {
    const base = collection(this.database(), collectionName)
    const q = publishedOnly
      ? query(base, where('isPublished', '==', true), orderBy('sortOrder', 'asc'))
      : query(base, orderBy('sortOrder', 'asc'))
    const snap = await getDocs(q)
    return snap.docs.map(d => ({ id: d.id, ...d.data() } as ContentRecord))
  }
  async save(collectionName: string, record: ContentRecord) {
    const { id, ...data } = record
    await setDoc(doc(this.database(), collectionName, id), { ...data, updatedAt: new Date() }, { merge: true })
  }
  async remove(collectionName: string, id: string) {
    await deleteDoc(doc(this.database(), collectionName, id))
  }
}
