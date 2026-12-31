import L from "leaflet";
import {Geolocation} from "@capacitor/geolocation";
import {AdMob,BannerAdSize,BannerAdPosition,BannerAdPluginEvents,AdmobConsentStatus} from "@capacitor-community/admob";
// Koordinatlar yaklaşıktır; kullanmadan önce haritadan kontrol edin.
const yerler=[
 ["Muradiye Camii ve Külliyesi","Şehzadeler",38.6117,27.4322],
 ["Sultan Camii ve Külliyesi","Şehzadeler",38.6127,27.4288],
 ["Ulu Camii","Şehzadeler",38.6096,27.4262],
 ["Ağlayan Kaya (Niobe)","Spil Dağı etekleri",38.6035,27.4265],
 ["Sardes Antik Kenti","Salihli",38.4880,28.0400],
 ["Thyateira Antik Kenti","Akhisar",38.9200,27.8380],
 ["Aigai Antik Kenti","Yunusemre",38.8313,27.1888],
 ["Philadelphia (St. Jean Kilisesi)","Alaşehir",38.3500,28.5186],
 ["Tarihi Kula evleri","Kula",38.5469,28.6486]
].map(([ad,ilce,lat,lon])=>({ad,ilce,lat,lon}));

const $=id=>document.getElementById(id);
const harita=L.map("harita").setView([38.62,27.9],9);
L.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}",
  {maxZoom:19,attribution:"Harita © Esri"}).addTo(harita);

let ben=null,benIsaret=null;
const km=(a,b)=>L.latLng(a).distanceTo(b)/1000;
const yolUrl=y=>`https://www.google.com/maps/dir/?api=1&destination=${y.lat},${y.lon}`;

function isaretle(y){
  y.isaret=L.circleMarker([y.lat,y.lon],{radius:9,color:"#fff",weight:2,fillColor:"#0d6e73",fillOpacity:1}).addTo(harita);
  y.isaret.bindPopup(()=>`<b>${y.ad}</b><br>${y.ilce}${ben?`<br>Kuş uçuşu ${km(ben,[y.lat,y.lon]).toFixed(1)} km`:""}<br><a href="${yolUrl(y)}" target="_blank">Yol tarifi al</a>`);
}
yerler.forEach(isaretle);

function ciz(){
  const s=[...yerler];
  if(ben)s.sort((a,b)=>km(ben,[a.lat,a.lon])-km(ben,[b.lat,b.lon]));
  $("liste").replaceChildren(...s.map(y=>{
    const li=document.createElement("li");
    li.tabIndex=0;
    li.innerHTML=`<div>${y.ad}<small>${y.ilce}</small></div><b class="km">${ben?km(ben,[y.lat,y.lon]).toFixed(1)+" km":""}</b><a class="yol" href="${yolUrl(y)}" target="_blank">Yol tarifi</a>`;
    const sec=e=>{if(e.target.closest("a"))return;harita.setView([y.lat,y.lon],14);y.isaret.openPopup()};
    li.onclick=sec;
    li.onkeydown=e=>{if(e.key==="Enter")sec(e)};
    return li;
  }));
}

function konumAyarla(p,metin){
  ben=p;
  if(benIsaret)benIsaret.setLatLng(p);
  else benIsaret=L.circleMarker(p,{radius:8,color:"#fff",weight:3,fillColor:"#d1345b",fillOpacity:1}).addTo(harita).bindTooltip("Buradasın");
  $("durum").textContent=metin+" Liste en yakından uzağa sıralandı (kuş uçuşu).";
  ciz();
}

const hata="Konum alınamadı. İzni kontrol et ya da haritada bulunduğun noktaya dokun.";
$("konum").onclick=async()=>{
  $("durum").textContent="Konum alınıyor…";
  try{
    const r=await Geolocation.getCurrentPosition({enableHighAccuracy:true,timeout:10000});
    const p=[r.coords.latitude,r.coords.longitude];
    konumAyarla(p,"Konumun alındı.");harita.setView(p,11);
  }catch(e){$("durum").textContent=hata}
};
harita.on("click",e=>konumAyarla([e.latlng.lat,e.latlng.lng],"Seçtiğin nokta kullanılıyor."));
ciz();

// Reklam. Yayına çıkarken kendi banner kimliğini yaz ve TEST değerini false yap.
const TEST=true;
const BANNER_ID="ca-app-pub-3940256099942544/6300978111"; // Google test kimliği
async function reklam(){
  try{
    await AdMob.initialize();
    let izin=await AdMob.requestConsentInfo();
    if(izin.isConsentFormAvailable&&izin.status===AdmobConsentStatus.REQUIRED)izin=await AdMob.showConsentForm();
    if(izin.canRequestAds===false)return;
    await AdMob.addListener(BannerAdPluginEvents.SizeChanged,s=>{
      document.documentElement.style.setProperty("--reklam",s.height+"px");
      harita.invalidateSize();
    });
    await AdMob.showBanner({adId:BANNER_ID,adSize:BannerAdSize.ADAPTIVE_BANNER,position:BannerAdPosition.BOTTOM_CENTER,isTesting:TEST});
  }catch(e){console.warn("Reklam yüklenemedi",e)}
}
reklam();

// Manisa ilindeki adı olan tüm "historic" kayıtları (OpenStreetMap). Haftada bir yenilenir.
const kacis=t=>String(t).replace(/[&<>"']/g,c=>`&#${c.charCodeAt(0)};`);
const TUR={archaeological_site:"Arkeolojik alan",ruins:"Kalıntı",castle:"Kale",tomb:"Mezar / türbe",monument:"Anıt",memorial:"Anma yeri",mosque:"Tarihi cami",building:"Tarihi yapı",bridge:"Tarihi köprü",fountain:"Tarihi çeşme"};
const SORGU='[out:json][timeout:60];area["ISO3166-2"="TR-45"]->.a;nwr["historic"]["name"](area.a);out center tags;';

function ekle(liste){
  for(const y of liste){
    if(yerler.some(v=>km([v.lat,v.lon],[y.lat,y.lon])<0.15))continue; // yinelenen kayıt
    isaretle(y);yerler.push(y);
  }
  ciz();
}

async function tumYerler(){
  let kayit=null;
  try{kayit=JSON.parse(localStorage.getItem("yerler"))}catch(e){}
  if(kayit&&Date.now()-kayit.zaman<7*864e5){ekle(kayit.liste);return}
  try{
    const r=await fetch("https://overpass-api.de/api/interpreter",{method:"POST",body:new URLSearchParams({data:SORGU})});
    if(!r.ok)throw new Error(r.status);
    const liste=(await r.json()).elements.map(e=>({
      ad:kacis(e.tags["name:tr"]||e.tags.name),
      ilce:TUR[e.tags.historic]||"Tarihi yer",
      lat:e.lat??e.center?.lat, lon:e.lon??e.center?.lon
    })).filter(y=>y.lat&&y.lon);
    if(!liste.length)throw new Error("boş");
    ekle(liste);
    try{localStorage.setItem("yerler",JSON.stringify({zaman:Date.now(),liste}))}catch(e){}
  }catch(e){
    console.warn(e);
    if(kayit)ekle(kayit.liste);
    else $("durum").textContent="Tüm yerler indirilemedi. İnterneti kontrol edip uygulamayı yeniden aç.";
  }
 $("konum").click();
}
harita.attributionControl.addAttribution("Yer verisi © OpenStreetMap katkıcıları");
tumYerler();
