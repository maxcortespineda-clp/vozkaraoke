// Añade los permisos de micrófono al AndroidManifest.xml generado por Capacitor
const fs = require('fs');
const p = 'android/app/src/main/AndroidManifest.xml';
let x = fs.readFileSync(p, 'utf8');
for (const perm of ['RECORD_AUDIO', 'MODIFY_AUDIO_SETTINGS']) {
  if (!x.includes('android.permission.' + perm)) {
    x = x.replace('</manifest>', '    <uses-permission android:name="android.permission.' + perm + '" />\n</manifest>');
  }
}
fs.writeFileSync(p, x);
console.log('Permisos de micrófono añadidos al manifiesto.');
