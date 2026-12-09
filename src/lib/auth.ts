import { onAuthStateChanged, signInWithEmailAndPassword, signOut, type User } from 'firebase/auth'
import { auth } from './firebase'

const allowedAdmins = (import.meta.env.VITE_ADMIN_EMAILS ?? '').split(',').map((v: string) => v.trim().toLowerCase()).filter(Boolean)
export function watchAuth(callback: (user: User | null) => void) {
  if (!auth) { callback(null); return () => {} }
  return onAuthStateChanged(auth, callback)
}
export async function adminSignIn(email: string, password: string) {
  if (!auth) throw new Error('Firebase is not configured.')
  const result = await signInWithEmailAndPassword(auth, email, password)
  if (!result.user.email || !allowedAdmins.includes(result.user.email.toLowerCase())) {
    await signOut(auth)
    throw new Error('This account is not authorised to access the admin area.')
  }
  return result.user
}
export async function adminSignOut() { if (auth) await signOut(auth) }
export function isAllowedAdmin(user: User | null) {
  return Boolean(user?.email && allowedAdmins.includes(user.email.toLowerCase()))
}
