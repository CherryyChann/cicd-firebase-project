const firebase = require('firebase/compat/app');

require('firebase/compat/auth');
require('firebase/compat/firestore');

const firebaseConfig = {
  apiKey: 'SUA_API_KEY',
  authDomain: 'SEU_AUTH_DOMAIN',
  projectId: 'SEU_PROJECT_ID',
  storageBucket: 'SEU_STORAGE_BUCKET',
  messagingSenderId: 'SEU_MESSAGING_SENDER_ID',
  appId: 'SEU_APP_ID'
};

if (!firebase.apps.length) {
  firebase.initializeApp(firebaseConfig);
}

const auth = firebase.auth();
const db = firebase.firestore();

// Cadastrar usuário
async function cadastrarUsuario(email, senha) {
  const resultado = await auth.createUserWithEmailAndPassword(email, senha);

  await db.collection('users').doc(resultado.user.uid).set({
    email: email
  });

  return resultado.user;
}

// Fazer login
function loginUsuario(email, senha) {
  return auth.signInWithEmailAndPassword(email, senha);
}

// Encerrar sessão
function logoutUsuario() {
  return auth.signOut();
}

module.exports = {
  firebase,
  auth,
  db,
  cadastrarUsuario,
  loginUsuario,
  logoutUsuario
};