import * as admin from 'firebase-admin';

if (!admin.apps.length) {
  try {
    // Si tienes una key de service account en base64 en tus variables de entorno:
    // const serviceAccount = JSON.parse(Buffer.from(process.env.FIREBASE_SERVICE_ACCOUNT_KEY || '', 'base64').toString());
    // admin.initializeApp({ credential: admin.credential.cert(serviceAccount) });
    
    // Por defecto usa Application Default Credentials (ADC) o el projectId directamente
    admin.initializeApp({
      projectId: "guapisima-estudio-2026",
    });
  } catch (error) {
    console.error('Error inicializando Firebase Admin:', error);
  }
}

export const adminDb = admin.firestore();
