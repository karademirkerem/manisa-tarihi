// "cap add android" sonrasında izinleri ve AdMob uygulama kimliğini ekler.
import {readFileSync,writeFileSync} from "node:fs";
const APP_ID="ca-app-pub-3940256099942544~3347511713"; // Google test kimliği, yayında değiştir
const dosya="android/app/src/main/AndroidManifest.xml";
let m=readFileSync(dosya,"utf8");
if(!m.includes("gms.ads.APPLICATION_ID")){
  m=m.replace("</application>",`    <meta-data android:name="com.google.android.gms.ads.APPLICATION_ID" android:value="${APP_ID}"/>\n    </application>`);
  m=m.replace("</manifest>",`    <uses-permission android:name="android.permission.ACCESS_COARSE_LOCATION"/>\n    <uses-permission android:name="android.permission.ACCESS_FINE_LOCATION"/>\n</manifest>`);
  writeFileSync(dosya,m);
}
