const { onCall, HttpsError } = require('firebase-functions/v2/https')
const { initializeApp } = require('firebase-admin/app')
const { getFirestore, FieldValue } = require('firebase-admin/firestore')
initializeApp()
const db = getFirestore()

// Callable backend: public users can submit enquiries, but cannot read them.
exports.submitInquiry = onCall({ enforceAppCheck: true }, async (request) => {
  const { name, email, company = '', type = '', message, website = '' } = request.data || {}
  // Honeypot field: bots that fill this field are silently accepted and discarded.
  if (website) return { accepted: true }
  if (typeof name !== 'string' || name.trim().length < 2 || name.length > 120) throw new HttpsError('invalid-argument', 'Enter a valid name.')
  if (typeof email !== 'string' || !/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(email) || email.length > 254) throw new HttpsError('invalid-argument', 'Enter a valid work email.')
  if (typeof message !== 'string' || message.trim().length < 10 || message.length > 5000) throw new HttpsError('invalid-argument', 'Message must be between 10 and 5,000 characters.')
  await db.collection('inquiries').add({
    name: name.trim(), email: email.trim(), company: String(company).slice(0,160),
    type: String(type).slice(0,100), message: message.trim(),
    createdAt: FieldValue.serverTimestamp(), status: 'new'
  })
  return { accepted: true }
})
