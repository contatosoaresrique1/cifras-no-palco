// Só o que o app usa do Firebase. Gera docs/vendor/firebase.js com: npm run vendor
export {initializeApp} from 'firebase/app';
export {getAuth,connectAuthEmulator,onAuthStateChanged,signInWithPopup,GoogleAuthProvider,signInWithEmailAndPassword,createUserWithEmailAndPassword,sendPasswordResetEmail,signOut} from 'firebase/auth';
export {getDatabase,connectDatabaseEmulator,ref,onValue,get,set,update,onDisconnect} from 'firebase/database';
