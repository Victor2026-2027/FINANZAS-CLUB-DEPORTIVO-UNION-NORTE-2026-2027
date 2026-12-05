/* Conexión a la nube del club (Firebase).
   Estos datos NO son secretos: identifican el proyecto. Quién puede ver o cambiar las cuentas
   lo deciden las reglas de seguridad de Firestore, que se configuran en la consola de Firebase.
   Si se cambia a window.UN_NUBE = null, la app vuelve a guardar todo solo en el teléfono. */
window.UN_NUBE = {
  config: {
    apiKey: "AIzaSyB2zWBUPkLyqvNSY4RL5hzZPdBxtdnJOWs",
    authDomain: "tesoreria-union-norte.firebaseapp.com",
    projectId: "tesoreria-union-norte",
    storageBucket: "tesoreria-union-norte.firebasestorage.app",
    messagingSenderId: "919456747317",
    appId: "1:919456747317:web:eb53c65bc1443403b6067c"
  }
};
