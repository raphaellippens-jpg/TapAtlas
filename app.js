const I18N = {
 en:{eyebrow:"YOUR WORLD, YOUR KNOWLEDGE",subtitle:"Pick a chapter, choose a challenge, and build your geography knowledge.",choose:"Choose a chapter",done:"Answered",accuracy:"Accuracy",streak:"Current streak",tap:"Find country",type:"Name + capital",questionLabel:"YOUR QUESTION",start:"Choose a chapter to begin",startHint:"The map and questions will appear here.",tapPrompt:"Find this country on the map:",tapHint:"Tap the country shape on the map.",typePrompt:"Which country is highlighted?",typeHint:"Write the country name and its capital.",country:"Country",capital:"Capital",countryPlaceholder:"Type the country name",capitalPlaceholder:"Type its capital",check:"Check answers",skip:"Skip",next:"Next question →",progress:"Chapter progress",correct:"Correct",wrong:"Needs practice",nothing:"Nothing here yet.",retry:"Practise incorrect answers →",history:"Your answer history",historySub:"Review what you know and what needs practice.",reset:"Reset progress",mapLoading:"Loading world map…",mapReady:"Map ready — select a chapter and start!",mapError:"Map data could not load. Check your internet connection and reload.",target:"Highlighted country",other:"Other countries",right:"Correct!",wrongAnswer:"Not quite.",countryWas:"Country:",capitalWas:"Capital:",tapRight:"Correct country! Nice work.",tapWrong:"That was not the right country.",countryRight:"Country ✓",countryWrong:"Country ✕",capitalRight:"Capital ✓",capitalWrong:"Capital ✕",micro:"This country is a microstate and has no capital question in this quiz.",allDone:"You've completed this chapter!",skipped:"Skipped — answer not counted.",retryMode:"Practice incorrect answers",noWrong:"No incorrect answers to retry.",chapterCount:"countries",answered:"answered",resetConfirm:"Reset all your quiz history?",noCapital:"No capital question",countryName:"Country",capitalName:"Capital",loadError:"Could not load country data."},
 nl:{eyebrow:"JOUW WERELD, JOUW KENNIS",subtitle:"Kies een hoofdstuk, selecteer een uitdaging en bouw je aardrijkskundekennis op.",choose:"Kies een hoofdstuk",done:"Beantwoord",accuracy:"Juistheid",streak:"Huidige reeks",tap:"Zoek het land",type:"Naam + hoofdstad",questionLabel:"JOUW VRAAG",start:"Kies een hoofdstuk om te beginnen",startHint:"De kaart en vragen verschijnen hier.",tapPrompt:"Zoek dit land op de kaart:",tapHint:"Tik op de vorm van het land op de kaart.",typePrompt:"Welk land is gemarkeerd?",typeHint:"Typ de naam van het land en de hoofdstad.",country:"Land",capital:"Hoofdstad",countryPlaceholder:"Typ de naam van het land",capitalPlaceholder:"Typ de hoofdstad",check:"Controleer antwoorden",skip:"Overslaan",next:"Volgende vraag →",progress:"Hoofdstukvoortgang",correct:"Juist",wrong:"Nog oefenen",nothing:"Nog niets.",retry:"Oefen foute antwoorden →",history:"Jouw antwoordgeschiedenis",historySub:"Bekijk wat je kent en wat nog oefening vraagt.",reset:"Voortgang wissen",mapLoading:"Wereldkaart laden…",mapReady:"Kaart klaar — kies een hoofdstuk en start!",mapError:"Kaartgegevens konden niet laden. Controleer je internetverbinding en laad opnieuw.",target:"Gemarkeerd land",other:"Andere landen",right:"Juist!",wrongAnswer:"Niet helemaal.",countryWas:"Land:",capitalWas:"Hoofdstad:",tapRight:"Juist land! Goed gedaan.",tapWrong:"Dat was niet het juiste land.",countryRight:"Land ✓",countryWrong:"Land ✕",capitalRight:"Hoofdstad ✓",capitalWrong:"Hoofdstad ✕",micro:"Dit land is een ministaat en heeft in deze quiz geen hoofdstadvraag.",allDone:"Je hebt dit hoofdstuk voltooid!",skipped:"Overgeslagen — antwoord niet meegeteld.",retryMode:"Foute antwoorden oefenen",noWrong:"Geen foute antwoorden om opnieuw te oefenen.",chapterCount:"landen",answered:"beantwoord",resetConfirm:"Je volledige antwoordgeschiedenis wissen?",noCapital:"Geen hoofdstadvraag",countryName:"Land",capitalName:"Hoofdstad",loadError:"Landgegevens konden niet laden."},
 fr:{eyebrow:"TON MONDE, TES CONNAISSANCES",subtitle:"Choisis un chapitre, sélectionne un défi et développe tes connaissances géographiques.",choose:"Choisir un chapitre",done:"Réponses",accuracy:"Précision",streak:"Série actuelle",tap:"Trouver le pays",type:"Nom + capitale",questionLabel:"TA QUESTION",start:"Choisis un chapitre pour commencer",startHint:"La carte et les questions apparaîtront ici.",tapPrompt:"Trouve ce pays sur la carte :",tapHint:"Appuie sur la forme du pays sur la carte.",typePrompt:"Quel pays est en surbrillance ?",typeHint:"Écris le nom du pays et sa capitale.",country:"Pays",capital:"Capitale",countryPlaceholder:"Écris le nom du pays",capitalPlaceholder:"Écris sa capitale",check:"Vérifier les réponses",skip:"Passer",next:"Question suivante →",progress:"Progression du chapitre",correct:"Correct",wrong:"À réviser",nothing:"Rien pour le moment.",retry:"Réviser les réponses incorrectes →",history:"Historique de tes réponses",historySub:"Consulte ce que tu connais et ce qu'il faut réviser.",reset:"Réinitialiser",mapLoading:"Chargement de la carte…",mapReady:"Carte prête — choisis un chapitre et commence !",mapError:"Impossible de charger la carte. Vérifie ta connexion et recharge la page.",target:"Pays en surbrillance",other:"Autres pays",right:"Correct !",wrongAnswer:"Pas tout à fait.",countryWas:"Pays :",capitalWas:"Capitale :",tapRight:"Bon pays ! Bien joué.",tapWrong:"Ce n'était pas le bon pays.",countryRight:"Pays ✓",countryWrong:"Pays ✕",capitalRight:"Capitale ✓",capitalWrong:"Capitale ✕",micro:"Ce pays est une micro-État ; aucune question sur sa capitale n'est proposée.",allDone:"Tu as terminé ce chapitre !",skipped:"Passé — réponse non comptabilisée.",retryMode:"Réviser les réponses incorrectes",noWrong:"Aucune réponse incorrecte à réviser.",chapterCount:"pays",answered:"répondu",resetConfirm:"Effacer tout ton historique ?",noCapital:"Pas de question sur la capitale",countryName:"Pays",capitalName:"Capitale",loadError:"Impossible de charger les données des pays."}
};
const CHAPTERS=["Europe","Asia","North America","South America","Oceania","Africa","World"];
const CHAPTER_EMOJI={"Europe":"🌍","Asia":"🌏","North America":"🌎","South America":"🌎","Oceania":"🏝️","Africa":"🌍","World":"🗺️"};
// Microstates are deliberately excluded from capital questions.
const MICROSTATES=new Set(["AND","LIE","MCO","SMR","VAT","MLT"]);
const REGION_MAP={
 Europe:new Set(["Europe"]),Asia:new Set(["Asia"]),Africa:new Set(["Africa"]),
 Oceania:new Set(["Oceania"]), "North America":new Set(["North America"]),
 "South America":new Set(["South America"])
};
const $=id=>document.getElementById(id);
let lang="en",chapter="Europe",mode="tap",countries=[],features=[],map,geoLayer,selected=null,answered=false,streak=0,queue=[],queueIndex=0,retryOnly=false;
let history=loadHistory();
function loadHistory(){try{return JSON.parse(localStorage.getItem("atlastap-history")||'{"correct":[],"wrong":[],"attempts":0,"hits":0}')}catch{return {correct:[],wrong:[],attempts:0,hits:0}}}
function saveHistory(){localStorage.setItem("atlastap-history",JSON.stringify(history))}
function t(k){return I18N[lang][k]||I18N.en[k]||k}
function nameOf(c){if(lang==="en")return c.name.common;if(lang==="nl")return c.translations?.nld?.common||c.name.common;if(lang==="fr")return c.translations?.fra?.common||c.name.common;return c.name.common}
function capitalOf(c){return c.capital?.[0]||""}
function norm(s){return String(s||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[^a-z0-9]/g,"")}
function answerNames(c){let vals=[c.name.common,c.name.official,c.translations?.nld?.common,c.translations?.fra?.common,c.translations?.eng?.common];return [...new Set(vals.filter(Boolean).map(norm))]}
function capitalNames(c){return [...new Set([...(c.capital||[]),c.capitalInfo?.[lang]].filter(Boolean).map(norm))]}
function chapterCountries(){return countries.filter(c=>chapter==="World"||REGION_MAP[chapter]?.has(c.region))}
function updateText(){
 $("eyebrow").textContent=t("eyebrow");$("pageSubtitle").textContent=t("subtitle");$("chapterHeading").textContent=t("choose");
 $("labelDone").textContent=t("done");$("labelAccuracy").textContent=t("accuracy");$("labelStreak").textContent=t("streak");
 $("modeTap").querySelector("span").textContent=t("tap");$("modeType").querySelector("span").textContent=t("type");
 $("questionLabel").textContent=t("questionLabel");$("countryLabel").textContent=t("country");$("capitalLabel").textContent=t("capital");
 $("countryAnswer").placeholder=t("countryPlaceholder");$("capitalAnswer").placeholder=t("capitalPlaceholder");$("submitTyped").textContent=t("check");
 $("skipQuestion").textContent=t("skip");$("nextQuestion").textContent=t("next");$("progressLabel").textContent=t("progress");
 $("correctHeading").textContent=t("correct");$("wrongHeading").textContent=t("wrong");$("retryWrong").textContent=t("retry");
 $("reviewHeading").textContent=t("history");$("reviewSubheading").textContent=t("historySub");$("resetProgress").textContent=t("reset");
 $("legendTarget").textContent=t("target");$("legendOther").textContent=t("other");
 document.querySelectorAll(".chapter").forEach(b=>{let ch=b.dataset.chapter;b.querySelector("span").textContent=ch==="World"?"World":ch});
 renderStats();renderHistory();renderChapterInfo();
}
function renderStats(){$("statDone").textContent=history.attempts;$("statAccuracy").textContent=history.attempts?Math.round(history.hits/history.attempts*100)+"%":"—";$("statStreak").textContent=streak}
function renderHistory(){
 $("correctCount").textContent=history.correct.length;$("wrongCount").textContent=history.wrong.length;
 const render=(id,arr)=>{const ul=$(id);ul.innerHTML="";if(!arr.length){ul.innerHTML=`<li class="empty">${t("nothing")}</li>`;return}
 arr.slice(-30).reverse().forEach(x=>{let li=document.createElement("li");li.textContent=x.name;let small=document.createElement("small");small.textContent=x.capital?`${t("capital")}: ${x.capital}`:x.chapter;li.appendChild(small);ul.appendChild(li)})};
 render("correctList",history.correct);render("wrongList",history.wrong);$("retryWrong").disabled=!history.wrong.length;
}
function renderChapterInfo(){let arr=chapterCountries();$("countryCount").textContent=`${arr.length} ${t("chapterCount")}`;let attempts=history.correct.length+history.wrong.length;$("progressText").textContent=`${Math.min(queueIndex,queue.length)} / ${queue.length}`;$("progressBar").style.width=(queue.length?Math.min(queueIndex/queue.length*100,100):0)+"%"}
async function init(){
 map=L.map("map",{worldCopyJump:true,minZoom:1,maxZoom:7,zoomControl:true}).setView([22,0],2);
 L.tileLayer("",{}); // Country polygons are rendered directly; no tile service required.
 try{
  $("mapStatus").textContent=t("mapLoading");
  const [geoRes,dataRes]=await Promise.all([
   fetch("https://raw.githubusercontent.com/datasets/geo-countries/master/data/countries.geojson"),
   fetch("https://restcountries.com/v3.1/all?fields=name,cca3,capital,region,subregion,translations,flags")
  ]);
  if(!geoRes.ok||!dataRes.ok)throw Error("network");
  const geo=await geoRes.json(),raw=await dataRes.json();
  countries=raw.filter(c=>c.cca3&&c.region&&c.name?.common).filter(c=>!["ATA"].includes(c.cca3));
  const byCode=new Map(countries.map(c=>[c.cca3,c]));
  features=geo.features.map(f=>{let p=f.properties||{};let code=p.ISO_A3||p.ADM0_A3||p.iso_a3;return {feature:f,country:byCode.get(code)}}).filter(x=>x.country);
  // Some map dataset codes use -99; fall back to common ISO aliases.
  const aliases={"-99":"", "KOS":"XKX"};
  geoLayer=L.geoJSON(features.map(x=>x.feature),{style:baseStyle,onEachFeature:(f,l)=>{let code=f.properties.ISO_A3||f.properties.ADM0_A3||f.properties.iso_a3;let c=byCode.get(code);if(!c)return;l.on("click",()=>handleMapClick(c));l.bindTooltip(()=>nameOf(c),{sticky:true});}}).addTo(map);
  $("mapStatus").textContent=t("mapReady");updateText();startChapter();
 }catch(e){$("mapStatus").textContent=t("mapError");$("question").textContent=t("loadError");console.error(e)}
}
function baseStyle(){return {color:"#52718a",weight:.7,fillColor:"#24445b",fillOpacity:.9}}
function styleFeature(f){let code=f.properties.ISO_A3||f.properties.ADM0_A3||f.properties.iso_a3;let c=countries.find(x=>x.cca3===code);let inChapter=c&&(chapter==="World"||REGION_MAP[chapter]?.has(c.region));return {color:"#52718a",weight:.7,fillColor:c&&selected?.cca3===c.cca3?"#f5c45b":inChapter?"#315a70":"#1a2a3c",fillOpacity:c&&selected?.cca3===c.cca3?1:.9}}
function refreshMap(){if(geoLayer)geoLayer.setStyle(styleFeature)}
function startChapter(){retryOnly=false;let arr=chapterCountries();queue=shuffle(arr.filter(c=>mode==="tap"||!MICROSTATES.has(c.cca3)&&capitalOf(c)));queueIndex=0;nextQuestion()}
function shuffle(a){return [...a].sort(()=>Math.random()-.5)}
function nextQuestion(){
 answered=false;selected=null;$("feedback").textContent="";$("feedback").className="feedback";$("nextQuestion").disabled=true;
 $("countryAnswer").value="";$("capitalAnswer").value="";
 if(queueIndex>=queue.length){$("question").textContent=t("allDone");$("questionHint").textContent="";$("answerFields").classList.add("hidden");refreshMap();renderChapterInfo();return}
 selected=queue[queueIndex];$("answerFields").classList.toggle("hidden",mode!=="type");
 if(mode==="tap"){$("question").textContent=`${t("tapPrompt")} ${nameOf(selected)}`;$("questionHint").textContent=t("tapHint")}
 else{$("question").textContent=t("typePrompt");$("questionHint").textContent=t("typeHint")}
 refreshMap();renderChapterInfo();
}
function handleMapClick(c){
 if(mode!=="tap"||answered||!selected)return;
 const valid=selected.cca3===c.cca3;recordAnswer(valid,selected,valid?t("tapRight"):t("tapWrong"),"tap");
}
function recordAnswer(valid,c,message,kind){
 answered=true;history.attempts++;if(valid){history.hits++;streak++}else streak=0;
 const entry={code:c.cca3,name:nameOf(c),capital:capitalOf(c),chapter};
 const list=valid?history.correct:history.wrong;
 if(!list.some(x=>x.code===entry.code))list.push(entry);
 if(valid){history.wrong=history.wrong.filter(x=>x.code!==entry.code)}
 else {history.correct=history.correct.filter(x=>x.code!==entry.code)}
 saveHistory();renderStats();renderHistory();
 $("feedback").className="feedback "+(valid?"good":"bad");
 $("feedback").textContent=message+(kind==="tap"&&!valid?` ${t("countryWas")} ${nameOf(c)}.`:"");
 $("nextQuestion").disabled=false;
 if(kind==="tap")refreshMap();
}
function submitTyped(){
 if(answered||!selected)return;
 const countryOK=answerNames(selected).includes(norm($("countryAnswer").value));
 const capitalOK=capitalNames(selected).includes(norm($("capitalAnswer").value));
 const valid=countryOK&&capitalOK;
 const msg=`${countryOK?t("countryRight"):t("countryWrong")} · ${capitalOK?t("capitalRight"):t("capitalWrong")} — ${t("countryWas")} ${nameOf(selected)} · ${t("capitalWas")} ${capitalOf(selected)}`;
 recordAnswer(valid,selected,msg,"type");
}
function skip(){if(answered||!selected)return;answered=true;$("feedback").className="feedback";$("feedback").textContent=t("skipped");$("nextQuestion").disabled=false}
document.querySelectorAll(".chapter").forEach(b=>b.addEventListener("click",()=>{chapter=b.dataset.chapter;document.querySelectorAll(".chapter").forEach(x=>x.classList.toggle("active",x===b));startChapter();renderChapterInfo()}));
document.querySelectorAll(".mode").forEach(b=>b.addEventListener("click",()=>{mode=b.dataset.mode;document.querySelectorAll(".mode").forEach(x=>x.classList.toggle("active",x===b));startChapter()}));
$("language").addEventListener("change",e=>{lang=e.target.value;updateText();if(selected&&!answered){$("question").textContent=mode==="tap"?`${t("tapPrompt")} ${nameOf(selected)}`:t("typePrompt");$("questionHint").textContent=mode==="tap"?t("tapHint"):t("typeHint")}refreshMap()});
$("submitTyped").addEventListener("click",submitTyped);
["countryAnswer","capitalAnswer"].forEach(id=>$(id).addEventListener("keydown",e=>{if(e.key==="Enter")submitTyped()}));
$("nextQuestion").addEventListener("click",()=>{queueIndex++;nextQuestion()});
$("skipQuestion").addEventListener("click",skip);
$("zoomReset").addEventListener("click",()=>map.setView([22,0],2));
$("retryWrong").addEventListener("click",()=>{if(!history.wrong.length)return;mode="type";document.querySelectorAll(".mode").forEach(x=>x.classList.toggle("active",x.dataset.mode===mode));queue=shuffle(history.wrong.map(x=>countries.find(c=>c.cca3===x.code)).filter(c=>c&&!MICROSTATES.has(c.cca3)&&capitalOf(c)));queueIndex=0;retryOnly=true;nextQuestion()});
$("resetProgress").addEventListener("click",()=>{if(!confirm(t("resetConfirm")))return;history={correct:[],wrong:[],attempts:0,hits:0};streak=0;saveHistory();renderStats();renderHistory()});
updateText();init();
