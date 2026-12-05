/* Conexión a la nube del club (Firebase).
   Estos datos NO son secretos: identifican el proyecto. Quién puede ver o cambiar las cuentas
   lo deciden las reglas de seguridad de Firestore, que se configuran en la consola de Firebase.
   Mientras esto esté en null, la app funciona como antes: todo queda solo en el teléfono. */
window.UN_NUBE = null;
/* Ejemplo cuando el proyecto exista:
window.UN_NUBE = {
  config: {
    apiKey: "...",
    authDomain: "....firebaseapp.com",
    projectId: "...",
    storageBucket: "....firebasestorage.app",
    messagingSenderId: "...",
    appId: "..."
  }
};
*/
