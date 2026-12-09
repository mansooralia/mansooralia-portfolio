import { getDownloadURL, ref, uploadBytes } from 'firebase/storage'
import { storage } from './firebase'

export async function uploadAsset(file: File, folder: 'resume' | 'profile' | 'projects') {
  if (!storage) throw new Error('Firebase Storage is not configured.')
  const allowed = folder === 'resume' ? ['application/pdf'] : ['image/jpeg', 'image/png', 'image/webp']
  if (!allowed.includes(file.type)) throw new Error(`Unsupported file type: ${file.type}`)
  const max = folder === 'resume' ? 10 : 5
  if (file.size > max * 1024 * 1024) throw new Error(`File must be smaller than ${max} MB.`)
  const path = `${folder}/${Date.now()}-${file.name.replace(/[^a-zA-Z0-9._-]/g, '-')}`
  const result = await uploadBytes(ref(storage, path), file, { contentType: file.type })
  return { path, url: await getDownloadURL(result.ref), name: file.name, size: file.size, contentType: file.type }
}
