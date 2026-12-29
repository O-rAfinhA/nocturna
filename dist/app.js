import { mapLabels, mapLink } from './maplink.js';
import { placeLabel, placeName } from './place-names.js';
import { navLabels, navLinks, recentStoriesHtml, sitePages, topicLinks, topicsHeading } from './site-links.js';
const $ = (selector) => document.querySelector(selector);

const translations = {
  pt: {
    masthead:'ATLAS DO INCOMUM', language:'Idioma', eyebrow:'EXPLORAR O DESCONHECIDO', headline:'Todo lugar guarda uma história.', intro:'Escolha um ponto do globo ou procure uma cidade para descobrir histórias próximas.', searchLabel:'Buscar cidade', searchPlaceholder:'Busque uma cidade ou região', explore:'Explorar', myLocation:'Minha localização', atlas:'ATLAS INTERATIVO', gesture:'ARRASTE PARA GIRAR · CLIQUE PARA ESCOLHER', mapError:'O globo está indisponível. Use a busca ou a lista de cidades abaixo.', selected:'LOCAL SELECIONADO', chooseCity:'Ou escolha uma cidade', cityHint:'Locais com histórias publicadas', disclaimer:'Um atlas de histórias incomuns pelo mundo.', footerPrivacy:'Sem cadastro. Localização opcional.', privacy:'Privacidade', regionalHeading:'Comentários da região', regionalEmpty:'Ainda não há comentários aprovados perto deste lugar.', publishedCount:'histórias publicadas mais próximas', documented:'DOCUMENTADO', unverified:'RELATO NÃO VERIFICADO', fiction:'FICÇÃO', chooseHint:'Arraste o globo ou escolha outro lugar.', empty:'Digite uma cidade ou escolha um ponto do globo.', locateFail:'Localização indisponível. Busque uma cidade ou escolha um ponto do globo.', locateSuccess:'Sua posição aproximada é usada apenas nesta sessão.', locatePending:'Aguardando permissão de localização…', region:'Região de', near:'Perto de', farther:'Histórias mais próximas, em outras regiões.', km:'km', zoomIn:'Aproximar', zoomOut:'Afastar', close:'Fechar', globeLabel:'Globo interativo; arraste para girar e clique para selecionar', placeLabel:'Globo interativo', viewGlobe:'Globo', viewMap:'Mapa detalhado', viewLabel:'Visualização', mapLabel:'Mapa detalhado; arraste para navegar e clique para selecionar', mapGesture:'ARRASTE PARA NAVEGAR · CLIQUE PARA ESCOLHER', mapLoading:'Abrindo mapa detalhado…', mapUnavailable:'Não foi possível carregar o mapa. O globo continua disponível.', mapChoice:'Clique no mapa para escolher um ponto exato.', readStory:'Ler história',streetView:'Ver no Street View',googleMaps:'Ver no Google Maps',approximateLocation:'Local aproximado', recentHeading:'Dossiês recentes',allStories:'Ver todos os dossiês',aboutHeading:'Sobre o Nocturna',aboutText:'O Nocturna é um atlas de histórias incomuns ligadas a lugares reais: crimes e casos não resolvidos, fenômenos sem explicação aceita, desaparecimentos, lendas e lugares marcados pela história. Cada dossiê está associado a um ponto do mapa, para que você descubra o que aconteceu perto de onde vive ou de onde pretende ir.',methodText:'Os dossiês são escritos a partir de fontes públicas e verificáveis, como decisões judiciais, documentos oficiais, arquivos de imprensa e estudos acadêmicos, listadas ao final de cada texto. Separamos o que está documentado do que é disputado ou não foi demonstrado, e cada história recebe uma classificação: documentado, relato não verificado ou ficção.',aboutLink:'Saiba como os dossiês são feitos',allStoriesShort:'Todos os dossiês',about:'Sobre',contact:'Contato',methodPage:'Como os dossiês são feitos',faq:'Perguntas frequentes',commentPolicy:'Política de comentários',footerNav:'Páginas do site', metaTitle:'Nocturna — Atlas do incomum', metaDescription:'Explore um atlas interativo de histórias incomuns pelo mundo.'
  },
  en: {
    masthead:'ATLAS OF THE UNUSUAL', language:'Language', eyebrow:'EXPLORE THE UNKNOWN', headline:'Every place has a story.', intro:'Pick a point on the globe or search for a city to discover nearby stories.', searchLabel:'Search for a city', searchPlaceholder:'Search for a city or region', explore:'Explore', myLocation:'My location', atlas:'INTERACTIVE ATLAS', gesture:'DRAG TO ROTATE · CLICK TO SELECT', mapError:'The globe is unavailable. Use search or the city list below.', selected:'SELECTED LOCATION', chooseCity:'Or choose a city', cityHint:'Places with published stories', disclaimer:'An atlas of unusual stories around the world.', footerPrivacy:'No account. Location is optional.', privacy:'Privacy', regionalHeading:'Comments from this region', regionalEmpty:'No approved comments near this place yet.', publishedCount:'closest published stories', documented:'DOCUMENTED', unverified:'UNVERIFIED ACCOUNT', fiction:'FICTION', chooseHint:'Rotate the globe or choose another place.', empty:'Enter a city or choose a point on the globe.', locateFail:'Location unavailable. Search for a city or select a point on the globe.', locateSuccess:'Your approximate position is used only for this session.', locatePending:'Waiting for location permission…', region:'Region of', near:'Near', farther:'Closest stories, in other regions.', km:'km', zoomIn:'Zoom in', zoomOut:'Zoom out', close:'Close', globeLabel:'Interactive globe; drag to rotate and click to select', placeLabel:'Interactive globe', viewGlobe:'Globe', viewMap:'Detailed map', viewLabel:'View', mapLabel:'Detailed map; drag to navigate and click to select', mapGesture:'DRAG TO PAN · CLICK TO SELECT', mapLoading:'Opening detailed map…', mapUnavailable:'Could not load the map. The globe is still available.', mapChoice:'Click the map to choose an exact point.', readStory:'Read story',streetView:'Open in Street View',googleMaps:'Open in Google Maps',approximateLocation:'Approximate location', recentHeading:'Recent dossiers',allStories:'See all dossiers',aboutHeading:'About Nocturna',aboutText:'Nocturna is an atlas of unusual stories tied to real places: crimes and unsolved cases, phenomena without an accepted explanation, disappearances, legends and places marked by history. Each dossier is pinned to a point on the map, so you can discover what happened near where you live or where you plan to go.',methodText:'Dossiers are written from public, verifiable sources, such as court rulings, official documents, press archives and academic studies, listed at the end of each text. We separate what is documented from what is disputed or has not been shown, and every story carries a classification: documented, unverified account or fiction.',aboutLink:'Learn how the dossiers are made',allStoriesShort:'All dossiers',about:'About',contact:'Contact',methodPage:'How the dossiers are made',faq:'FAQ',commentPolicy:'Comment policy',footerNav:'Site pages', metaTitle:'Nocturna — Atlas of the unusual', metaDescription:'Explore an interactive atlas of unusual stories around the world.'
  },
  es: {
    masthead:'ATLAS DE LO INSÓLITO', language:'Idioma', eyebrow:'EXPLORA LO DESCONOCIDO', headline:'Cada lugar guarda una historia.', intro:'Elige un punto del globo o busca una ciudad para descubrir historias cercanas.', searchLabel:'Buscar ciudad', searchPlaceholder:'Busca una ciudad o región', explore:'Explorar', myLocation:'Mi ubicación', atlas:'ATLAS INTERACTIVO', gesture:'ARRASTRA PARA GIRAR · HAZ CLIC PARA ELEGIR', mapError:'El globo no está disponible. Usa la búsqueda o la lista de ciudades.', selected:'UBICACIÓN SELECCIONADA', chooseCity:'O elige una ciudad', cityHint:'Lugares con historias publicadas', disclaimer:'Un atlas de historias insólitas por el mundo.', footerPrivacy:'Sin cuenta. Ubicación opcional.', privacy:'Privacidad', regionalHeading:'Comentarios de la región', regionalEmpty:'Todavía no hay comentarios aprobados cerca de este lugar.', publishedCount:'historias publicadas más cercanas', documented:'DOCUMENTADO', unverified:'RELATO NO VERIFICADO', fiction:'FICCIÓN', chooseHint:'Gira el globo o elige otro lugar.', empty:'Escribe una ciudad o elige un punto del globo.', locateFail:'Ubicación no disponible. Busca una ciudad o elige un punto del globo.', locateSuccess:'Tu posición aproximada se usa solo en esta sesión.', locatePending:'Esperando permiso de ubicación…', region:'Región de', near:'Cerca de', farther:'Historias más cercanas, en otras regiones.', km:'km', zoomIn:'Acercar', zoomOut:'Alejar', close:'Cerrar', globeLabel:'Globo interactivo; arrastra para girar y haz clic para elegir', placeLabel:'Globo interactivo', viewGlobe:'Globo', viewMap:'Mapa detallado', viewLabel:'Vista', mapLabel:'Mapa detallado; arrastra para navegar y haz clic para elegir', mapGesture:'ARRASTRA PARA NAVEGAR · HAZ CLIC PARA ELEGIR', mapLoading:'Abriendo mapa detallado…', mapUnavailable:'No se pudo cargar el mapa. El globo sigue disponible.', mapChoice:'Haz clic en el mapa para elegir un punto exacto.', readStory:'Leer historia',streetView:'Ver en Street View',googleMaps:'Ver en Google Maps',approximateLocation:'Ubicación aproximada', recentHeading:'Dosieres recientes',allStories:'Ver todos los dosieres',aboutHeading:'Acerca de Nocturna',aboutText:'Nocturna es un atlas de historias insólitas ligadas a lugares reales: crímenes y casos sin resolver, fenómenos sin explicación aceptada, desapariciones, leyendas y lugares marcados por la historia. Cada dosier está asociado a un punto del mapa, para que descubras qué ocurrió cerca de donde vives o de adonde piensas ir.',methodText:'Los dosieres se escriben a partir de fuentes públicas y verificables, como sentencias judiciales, documentos oficiales, archivos de prensa y estudios académicos, citadas al final de cada texto. Separamos lo que está documentado de lo que está en disputa o no se ha demostrado, y cada historia lleva una clasificación: documentado, relato no verificado o ficción.',aboutLink:'Descubre cómo se hacen los dosieres',allStoriesShort:'Todos los dosieres',about:'Acerca de',contact:'Contacto',methodPage:'Cómo se hacen los dosieres',faq:'Preguntas frecuentes',commentPolicy:'Política de comentarios',footerNav:'Páginas del sitio', metaTitle:'Nocturna — Atlas de lo insólito', metaDescription:'Explora un atlas interactivo de historias insólitas del mundo.'
  }
};

Object.assign(translations.pt, {disclaimer:'Um atlas de histórias incomuns pelo mundo.'});
Object.assign(translations.en, {disclaimer:'An atlas of unusual stories around the world.'});
Object.assign(translations.es, {disclaimer:'Un atlas de historias insólitas por el mundo.'});

Object.assign(translations.pt,{searchPlaceholder:'Busque uma cidade ou código postal',searching:'Buscando localidades…',searchChoices:'Escolha um resultado',searchNone:'Nenhum local encontrado. Tente incluir o país.',searchError:'A busca de localidades está indisponível. Use o mapa ou uma cidade sugerida.',searchShort:'Digite ao menos duas letras.',geodata:'Busca de locais:'});
Object.assign(translations.en,{searchPlaceholder:'Search for a city or postal code',searching:'Searching places…',searchChoices:'Choose a result',searchNone:'No place found. Try adding the country.',searchError:'Place search is unavailable. Use the map or a suggested city.',searchShort:'Enter at least two characters.',geodata:'Place search:'});
Object.assign(translations.es,{searchPlaceholder:'Busca una ciudad o código postal',searching:'Buscando lugares…',searchChoices:'Elige un resultado',searchNone:'No se encontró el lugar. Intenta añadir el país.',searchError:'La búsqueda de lugares no está disponible. Usa el mapa o una ciudad sugerida.',searchShort:'Escribe al menos dos caracteres.',geodata:'Búsqueda de lugares:'});
Object.assign(translations.pt,{cityHint:'Locais com histórias publicadas',noSelection:'Explore o globo',loadingStories:'Carregando histórias publicadas…',storiesError:'Não foi possível carregar as histórias. Tente atualizar a página.',noStories:'Ainda não há histórias publicadas.',selectStoryPlace:'Escolha um local para explorar as histórias.',chooseHint:'Escolha um ponto no globo ou no mapa, ou busque um lugar.',fiction:'FICÇÃO'});
Object.assign(translations.en,{cityHint:'Places with published stories',noSelection:'Explore the globe',loadingStories:'Loading published stories…',storiesError:'Could not load stories. Try refreshing the page.',noStories:'There are no published stories yet.',selectStoryPlace:'Choose a place to explore stories.',chooseHint:'Choose a point on the globe or map, or search for a place.',fiction:'FICTION'});
Object.assign(translations.es,{cityHint:'Lugares con historias publicadas',noSelection:'Explora el globo',loadingStories:'Cargando historias publicadas…',storiesError:'No se pudieron cargar las historias. Actualiza la página.',noStories:'Todavía no hay historias publicadas.',selectStoryPlace:'Elige un lugar para explorar historias.',chooseHint:'Elige un punto del globo o del mapa, o busca un lugar.',fiction:'FICCIÓN'});

let places = [];

const canvas = $('#globe');
const ctx = canvas.getContext('2d');
const stage = $('.globe-stage');
const GLOBE_ZOOM_MIN = .8;
const GLOBE_ZOOM_MAX = 3.5;
const deg = Math.PI / 180;
const state = {lang:readLang(), lon:-50, lat:-15, selected:null, zoom:1, pointer:null, moved:false, outlines:null, countries:[], notice:null, published:[],catalogStatus:'loading',regionalComments:[],view:'globe',map:null,mapMarker:null,storyLayer:null,mapZoom:12};
const countryNames = Object.fromEntries(['pt','en','es'].map(lang=>[lang,Intl.DisplayNames?new Intl.DisplayNames([{pt:'pt-BR',en:'en',es:'es'}[lang]],{type:'region'}):null]));
function readLang(){const path=location.pathname.split('/').filter(Boolean)[0];if(['pt','en','es'].includes(path))return path;const browserLanguage=(navigator.language||'en').toLowerCase();return browserLanguage.startsWith('pt')?'pt':browserLanguage.startsWith('es')?'es':'en'}
function t(key){return translations[state.lang][key]}
function fold(value){return value.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim()}
function wrap(lon){return ((lon+540)%360)-180}
function distance(a,b){const dlat=(b.lat-a.lat)*deg,dlon=(b.lon-a.lon)*deg,x=Math.sin(dlat/2)**2+Math.cos(a.lat*deg)*Math.cos(b.lat*deg)*Math.sin(dlon/2)**2;return 6371*2*Math.atan2(Math.sqrt(x),Math.sqrt(1-x))}
function coordinates(pos){const digits=state.view==='map'?5:1;return `${Math.abs(pos.lat).toFixed(digits).replace('.',state.lang==='en'?'.':',')}° ${pos.lat<0?'S':'N'} · ${Math.abs(pos.lon).toFixed(digits).replace('.',state.lang==='en'?'.':',')}° ${pos.lon<0?(state.lang==='en'?'W':'O'):'E'}`}
function nearest(pos){return [...places].sort((a,b)=>distance(pos,a)-distance(pos,b))}
function storyPlaces(stories){const found=new Map();for(const story of stories){const place=story.place;if(!place||!Number.isFinite(place.latitude)||!Number.isFinite(place.longitude))continue;const id=[place.city,place.region,place.country].join('|');if(!found.has(id))found.set(id,{id,city:place.city,region:place.region,country:place.country,lat:place.latitude,lon:place.longitude})}return [...found.values()].sort((a,b)=>a.city.localeCompare(b.city,'pt-BR'))}
function locationName(pos){if(pos.countryCenter){try{return new Intl.DisplayNames([{pt:'pt-BR',en:'en',es:'es'}[state.lang]],{type:'region'}).of(pos.countryCode)||pos.countryCode}catch{return pos.countryCode}}if(pos.city){if(!pos.countryCode&&pos.country)return placeLabel(pos,state.lang);let country=pos.country||pos.countryCode;try{if(pos.countryCode)country=new Intl.DisplayNames([{pt:'pt-BR',en:'en',es:'es'}[state.lang]],{type:'region'}).of(pos.countryCode)||country}catch{}return [pos.city,pos.region,country].filter(Boolean).join(', ')}const near=nearest(pos)[0];return near&&distance(pos,near)<80?placeLabel(near,state.lang):coordinates(pos)}
function setNotice(message){state.notice=message;$('#notice').textContent=message||t('chooseHint')}
function select(pos,notice,mapZoom){cancelPlaceSearch();state.selected=pos;state.lon=pos.lon;state.lat=pos.lat;state.zoom=Math.max(1,state.zoom);setNotice(notice||null);renderResults();draw();if(state.view==='map'&&state.map){state.map.setView([pos.lat,pos.lon],mapZoom||state.map.getZoom());updateMapMarker()}}
function renderResults(){const pos=state.selected;
  $('#place').textContent=pos?locationName(pos):t('noSelection');
  $('#stories').replaceChildren();
  if(state.catalogStatus==='loading'){$('#summary').textContent=t('loadingStories')}
  else if(state.catalogStatus==='error'){$('#summary').textContent=t('storiesError')}
  else if(!state.published.length){$('#summary').textContent=t('noStories')}
  else if(pos){
    const records=[...state.published].sort((a,b)=>distance(pos,{lat:a.place.latitude,lon:a.place.longitude})-distance(pos,{lat:b.place.latitude,lon:b.place.longitude})).slice(0,3);
    $('#summary').textContent=`${records.length} ${t('publishedCount')}`;
    for(const story of records){const km=Math.round(distance(pos,{lat:story.place.latitude,lon:story.place.longitude}));const link=document.createElement('a');link.className='story';link.href=`/${state.lang}/${state.lang==='en'?'stories':'historias'}/${story.slug}/`;const meta=document.createElement('span');meta.className='story-meta';meta.textContent=`${t(story.classification)} · ${km.toLocaleString(state.lang==='en'?'en-US':state.lang==='es'?'es-ES':'pt-BR')} ${t('km')}`;const title=document.createElement('span');title.className='story-title';title.textContent=story.translations[state.lang].title;const subtitle=document.createElement('span');subtitle.className='story-location';subtitle.textContent=placeName(story.place.city,state.lang);link.append(meta,title,subtitle);$('#stories').append(link)}
  }else{$('#summary').textContent=t('selectStoryPlace')}
  if(pos)renderRegional(pos);else $('#regional-comments').replaceChildren();
  $('#notice').textContent=state.notice||t('chooseHint');

}
function renderRegional(pos){const list=$('#regional-comments');list.replaceChildren();const comments=state.regionalComments.map(item=>({item,km:distance(pos,{lat:item.latitude,lon:item.longitude})})).filter(entry=>entry.km<=250).sort((a,b)=>a.km-b.km).slice(0,3);if(!comments.length){const p=document.createElement('p');p.textContent=t('regionalEmpty');list.append(p);return}for(const {item,km} of comments){const entry=document.createElement('div');entry.className='regional-item';const name=document.createElement('strong');name.textContent=item.author;const region=document.createElement('small');region.textContent=`${placeName(item.city,state.lang)} · ${Math.round(km)} ${t('km')}`;const body=document.createElement('p');body.textContent=item.body;entry.append(name,region,body);list.append(entry)}}
// Sugestões de cidades na busca; a lista de locais na página foi removida para manter o foco no globo.
function renderPlaces(){const datalist=$('#cities');datalist.replaceChildren();for(const place of places){const option=document.createElement('option');option.value=placeName(place.city,state.lang);datalist.append(option)}}
// Dossiês recentes (o HTML inicial já traz a lista gerada no build; aqui ela segue o idioma e o catálogo atual).
function renderRecent(){if(state.catalogStatus==='ready'&&state.published.length)$('#recent-stories').innerHTML=recentStoriesHtml(state.published,state.lang)}
function localize(lang){state.lang=lang;document.documentElement.lang={pt:'pt-BR',en:'en',es:'es'}[lang];$('#language').value=lang;for(const el of document.querySelectorAll('[data-i18n]'))el.textContent=t(el.dataset.i18n);for(const el of document.querySelectorAll('[data-placeholder]'))el.placeholder=t(el.dataset.placeholder);$('#search').setAttribute('aria-label',t('searchLabel'));$('#globe').setAttribute('aria-label',t('globeLabel'));$('#street-map').setAttribute('aria-label',t('mapLabel'));$('.view-switch').setAttribute('aria-label',t('viewLabel'));$('#globe-panel').setAttribute('aria-label',t('placeLabel'));$('.gesture').textContent=t(state.view==='map'?'mapGesture':'gesture');$('#zoom-in').setAttribute('aria-label',t('zoomIn'));$('#zoom-out').setAttribute('aria-label',t('zoomOut'));$('#zoom-in').title=t('zoomIn');$('#zoom-out').title=t('zoomOut');$('.brand').href=`/${lang}/`;$('#privacy-link').href=`/${lang}/privacidade.html`;for(const [id,page] of [['#archive-link','archive'],['#footer-archive','archive'],['#about-link','method'],['#footer-method','method'],['#footer-about','about'],['#footer-faq','faq'],['#footer-contact','contact'],['#footer-comments','comments']])$(id).href=sitePages[page][lang];$('.footer-links').setAttribute('aria-label',t('footerNav'));$('#main-nav').innerHTML=navLinks(lang);$('#main-nav').setAttribute('aria-label',navLabels[lang].nav);$('#topics-heading').textContent=topicsHeading[lang];$('#topics').innerHTML=topicLinks(lang);renderRecent();document.title=t('metaTitle');document.querySelector('meta[name=description]').content=t('metaDescription');$('#coordinates').textContent=coordinates(state);renderPlaces();state.notice=null;renderResults();renderStoryMarkers();draw()}

const LEAFLET_JS='https://cdn.jsdelivr.net/npm/leaflet@1.9.4/dist/leaflet.js';
const LEAFLET_CSS='https://cdn.jsdelivr.net/npm/leaflet@1.9.4/dist/leaflet.css';
// Load the detailed map only when the visitor requests it; map tiles reveal the viewed area to OSM.
let leafletLoad;
function loadLeaflet(){if(leafletLoad)return leafletLoad;leafletLoad=new Promise((resolve,reject)=>{const css=document.createElement('link');css.rel='stylesheet';css.href=LEAFLET_CSS;css.onerror=()=>reject(Error('Leaflet CSS unavailable'));document.head.append(css);const script=document.createElement('script');script.src=LEAFLET_JS;script.onload=()=>window.L?resolve(window.L):reject(Error('Leaflet unavailable'));script.onerror=()=>reject(Error('Leaflet unavailable'));document.head.append(script)});return leafletLoad}
function updateMapMarker(){if(!state.map||!state.selected)return;const at=[state.selected.lat,state.selected.lon];if(!state.mapMarker){state.mapMarker=window.L.circleMarker(at,{radius:8,color:'#fff0cf',weight:2,fillColor:'#bb9458',fillOpacity:1}).addTo(state.map)}else state.mapMarker.setLatLng(at)}
function renderStoryMarkers(){if(!state.map)return;const L=window.L;if(state.storyLayer)state.storyLayer.clearLayers();else state.storyLayer=L.layerGroup().addTo(state.map);for(const story of state.published){const {latitude,longitude}=story.place;const marker=L.circleMarker([latitude,longitude],{radius:7,color:'#f4d4a0',weight:2,fillColor:'#733d32',fillOpacity:.95,bubblingMouseEvents:false}).addTo(state.storyLayer);const panel=document.createElement('div');panel.className='story-map-popup';const title=document.createElement('strong');title.textContent=story.translations[state.lang].title;const place=document.createElement('span');place.textContent=placeName(story.place.city,state.lang);const link=document.createElement('a');link.href=`/${state.lang}/${state.lang==='en'?'stories':'historias'}/${encodeURIComponent(story.slug)}/`;link.textContent=t('readStory');panel.append(title,place,link);const map=mapLink(story.place);const street=document.createElement('a');street.className='street-view-link';street.href=map.href;street.target='_blank';street.rel='noopener noreferrer';street.textContent=mapLabels[state.lang][map.kind];panel.append(street);if(map.kind==='region'){const note=document.createElement('small');note.className='location-note';note.textContent=mapLabels[state.lang].approximate;panel.append(note)}marker.bindPopup(panel);marker.bindTooltip(story.translations[state.lang].title,{direction:'top'})}}
async function showMap(){if(state.view==='map')return;setNotice(t('mapLoading'));try{const L=await loadLeaflet();state.view='map';canvas.hidden=true;$('#street-map').hidden=false;$('#view-globe').setAttribute('aria-pressed','false');$('#view-map').setAttribute('aria-pressed','true');$('.gesture').textContent=t('mapGesture');if(!state.map){state.map=L.map('street-map',{zoomControl:false,scrollWheelZoom:true,maxZoom:19}).setView([state.lat,state.lon],state.mapZoom);L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:19,attribution:'&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">OpenStreetMap</a> contributors'}).addTo(state.map);state.map.on('click',({latlng})=>select({lat:latlng.lat,lon:latlng.lng},t('mapChoice')));state.map.on('zoomend',()=>{state.mapZoom=state.map.getZoom()})}state.map.invalidateSize();state.map.setView([state.lat,state.lon],state.mapZoom);updateMapMarker();renderStoryMarkers();$('#coordinates').textContent=coordinates(state);setNotice(t('mapChoice'))}catch{setNotice(t('mapUnavailable'))}}
function showGlobe(){if(state.view==='globe')return;state.view='globe';$('#street-map').hidden=true;canvas.hidden=false;$('#view-globe').setAttribute('aria-pressed','true');$('#view-map').setAttribute('aria-pressed','false');$('.gesture').textContent=t('gesture');setNotice(null);draw()}

function project(lon,lat,r,cx,cy){const lambda=wrap(lon-state.lon)*deg,phi=lat*deg,phi0=state.lat*deg;const visible=Math.sin(phi0)*Math.sin(phi)+Math.cos(phi0)*Math.cos(phi)*Math.cos(lambda);return {x:cx+r*Math.cos(phi)*Math.sin(lambda),y:cy-r*(Math.cos(phi0)*Math.sin(phi)-Math.sin(phi0)*Math.cos(phi)*Math.cos(lambda)),visible:visible>=0}}
function drawLine(points,r,cx,cy,color,width){ctx.beginPath();let previous=null;for(const [lon,lat] of points){const p=project(lon,lat,r,cx,cy);if(p.visible){if(previous&&previous.visible&&Math.abs(p.x-previous.x)<r*.5&&Math.abs(p.y-previous.y)<r*.5)ctx.lineTo(p.x,p.y);else ctx.moveTo(p.x,p.y)}previous=p}ctx.strokeStyle=color;ctx.lineWidth=width;ctx.stroke()}
function drawCountryLabels(r,cx,cy,w,h){
  const names=countryNames[state.lang];
  const occupied=[];
  for(const place of places){const p=project(place.lon,place.lat,r,cx,cy);if(p.visible)occupied.push({left:p.x-14,right:p.x+14,top:p.y-14,bottom:p.y+14})}
  if(state.selected){const p=project(state.selected.lon,state.selected.lat,r,cx,cy);if(p.visible)occupied.push({left:p.x-18,right:p.x+18,top:p.y-18,bottom:p.y+18})}
  ctx.save();ctx.font=`600 ${Math.min(12,10+Math.log2(state.zoom))}px Inter, sans-serif`;ctx.textAlign='center';ctx.textBaseline='middle';ctx.lineJoin='round';ctx.lineWidth=3;ctx.strokeStyle='#10202bdd';ctx.fillStyle='#e5d7ba';
  const minArea=120/Math.pow(state.zoom,3.5);
  for(const country of state.countries){
    if(!country.code||country.area<minArea)continue;
    const p=project(country.lon,country.lat,r,cx,cy);if(!p.visible)continue;
    const translated=country.code&&names?names.of(country.code):null;
    const name=translated&&translated!==country.code?translated:country.name;
    if(!name)continue;
    const width=ctx.measureText(name).width,half=width/2+4;
    const box={left:p.x-half,right:p.x+half,top:p.y-9,bottom:p.y+9};
    if(box.left<3||box.right>w-3||box.top<3||box.bottom>h-3)continue;
    const farX=Math.max(Math.abs(box.left-cx),Math.abs(box.right-cx));
    const farY=Math.max(Math.abs(box.top-cy),Math.abs(box.bottom-cy));
    if(Math.hypot(farX,farY)>r-3)continue;
    if(occupied.some(other=>box.left<other.right&&box.right>other.left&&box.top<other.bottom&&box.bottom>other.top))continue;
    ctx.strokeText(name,p.x,p.y);ctx.fillText(name,p.x,p.y);occupied.push(box);
  }
  ctx.restore();
}
function draw(){if(!ctx){$('#globe-error').hidden=false;return}const box=stage.getBoundingClientRect(),w=box.width,h=box.height;if(!w||!h)return;const dpr=Math.min(window.devicePixelRatio||1,2);canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,w,h);const cx=w/2,cy=h/2,r=Math.min(w*.43,h*.46)*state.zoom;const glow=ctx.createRadialGradient(cx-r*.25,cy-r*.32,r*.08,cx,cy,r*1.4);glow.addColorStop(0,'#29495a');glow.addColorStop(.58,'#163043');glow.addColorStop(1,'#08121c');ctx.beginPath();ctx.arc(cx,cy,r,0,Math.PI*2);ctx.fillStyle=glow;ctx.fill();ctx.strokeStyle='#79919a';ctx.lineWidth=1.25;ctx.stroke();ctx.save();ctx.beginPath();ctx.arc(cx,cy,r,0,Math.PI*2);ctx.clip();for(let lon=-180;lon<=180;lon+=15){const line=[];for(let lat=-90;lat<=90;lat+=2)line.push([lon,lat]);drawLine(line,r,cx,cy,'#6e8b99',.45)}for(let lat=-75;lat<=75;lat+=15){const line=[];for(let lon=-180;lon<=180;lon+=2)line.push([lon,lat]);drawLine(line,r,cx,cy,'#6e8b99',.45)}if(state.outlines)for(const line of state.outlines)drawLine(line,r,cx,cy,'#9bb0a8',.75);drawCountryLabels(r,cx,cy,w,h);for(const place of places){const p=project(place.lon,place.lat,r,cx,cy);if(p.visible){ctx.beginPath();ctx.arc(p.x,p.y,place.id===state.selected?.id?4.6:3.4,0,Math.PI*2);ctx.fillStyle='#3ddc84';ctx.fill();ctx.lineWidth=1.2;ctx.strokeStyle='#0b2a1a';ctx.stroke()}}if(state.selected){const marker=project(state.selected.lon,state.selected.lat,r,cx,cy);if(marker.visible){ctx.beginPath();ctx.arc(marker.x,marker.y,12,0,Math.PI*2);ctx.fillStyle='#d7b77b30';ctx.fill();ctx.beginPath();ctx.arc(marker.x,marker.y,4.3,0,Math.PI*2);ctx.fillStyle='#f5d397';ctx.fill()}}ctx.restore();$('#coordinates').textContent=coordinates(state)}

// Decode the published Natural Earth world-atlas TopoJSON into longitude/latitude outlines.
function countryAnchor(points){
  if(points.length<3)return null;
  const unwrapped=[points[0].slice()];
  for(let i=1;i<points.length;i++){let lon=points[i][0];const previous=unwrapped.at(-1)[0];while(lon-previous>180)lon-=360;while(lon-previous< -180)lon+=360;unwrapped.push([lon,points[i][1]])}
  let signedArea=0,minLat=90,maxLat=-90;
  for(let i=0;i<unwrapped.length;i++){const a=unwrapped[i],b=unwrapped[(i+1)%unwrapped.length];signedArea+=a[0]*b[1]-b[0]*a[1];minLat=Math.min(minLat,a[1]);maxLat=Math.max(maxLat,a[1])}
  let widest=null;
  for(const fraction of [.5,.38,.62,.25,.75]){
    const lat=minLat+(maxLat-minLat)*fraction,crossings=[];
    for(let i=0;i<unwrapped.length;i++){const a=unwrapped[i],b=unwrapped[(i+1)%unwrapped.length];if((a[1]<=lat&&b[1]>lat)||(b[1]<=lat&&a[1]>lat))crossings.push(a[0]+(lat-a[1])*(b[0]-a[0])/(b[1]-a[1]))}
    crossings.sort((a,b)=>a-b);
    for(let i=0;i+1<crossings.length;i+=2){const width=crossings[i+1]-crossings[i];if(!widest||width>widest.width)widest={lon:wrap((crossings[i]+crossings[i+1])/2),lat,width}}
  }
  return widest?{lon:widest.lon,lat:widest.lat,area:Math.abs(signedArea)/2}:null;
}
function topoShapes(topology,codes){
  const scale=topology.transform.scale,translate=topology.transform.translate,cache=new Map();
  function arc(index){const id=index<0?~index:index;if(!cache.has(id)){let x=0,y=0;cache.set(id,topology.arcs[id].map(([dx,dy])=>{x+=dx;y+=dy;return[x*scale[0]+translate[0],y*scale[1]+translate[1]]}))}const coords=cache.get(id);return index<0?[...coords].reverse():coords}
  function ring(indices){return indices.flatMap((index,i)=>{const line=arc(index);return i?line.slice(1):line})}
  const lines=[],countries=[];
  for(const geometry of topology.objects.countries.geometries){
    const polygons=geometry.type==='Polygon'?[geometry.arcs]:geometry.type==='MultiPolygon'?geometry.arcs:[];
    let anchor=null;
    for(const polygon of polygons){
      for(const indices of polygon)lines.push(ring(indices));
      const candidate=countryAnchor(ring(polygon[0]));
      if(candidate&&(!anchor||candidate.area>anchor.area))anchor=candidate;
    }
    if(anchor)countries.push({...anchor,code:codes[geometry.id],name:geometry.properties?.name});
  }
  countries.sort((a,b)=>b.area-a.area);
  return {lines,countries};
}
Promise.all([
  fetch('https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json').then(response=>{if(!response.ok)throw Error('map unavailable');return response.json()}),
  fetch('/country-codes.json').then(response=>response.ok?response.json():{}).catch(()=>({})),
]).then(([topology,codes])=>{const shapes=topoShapes(topology,codes);state.outlines=shapes.lines;state.countries=shapes.countries;draw();startAtCountry()}).catch(()=>{state.atlasFailed=true;draw();startAtCountry()});

let searchController=null,searchSequence=0;
function cancelPlaceSearch(){searchSequence++;searchController?.abort();searchController=null;$('#search-results').replaceChildren();$('#search-results').hidden=true}
function placeTitle(place){return [place.name,place.admin1,place.country].filter(Boolean).join(', ')}
$('#search').addEventListener('input',cancelPlaceSearch);
$('#search-form').addEventListener('submit',async event=>{
  event.preventDefault();cancelPlaceSearch();const query=$('#search').value.trim();if(query.length<2){setNotice(t('searchShort'));return}
  const exact=places.find(place=>[place.city,placeName(place.city,state.lang),[place.city,place.region].join(', '),[place.city,place.region,place.country].join(', '),placeLabel(place,state.lang)].some(name=>fold(name)===fold(query)));
  if(exact){select(exact,null,12);$('#search').value='';return}
  const sequence=searchSequence;searchController=new AbortController();setNotice(t('searching'));
  try{
    const url=new URL('https://geocoding-api.open-meteo.com/v1/search');url.search=new URLSearchParams({name:query,count:'6',language:state.lang,format:'json'}).toString();
    const response=await fetch(url,{signal:searchController.signal});if(!response.ok)throw Error('geocoding unavailable');const data=await response.json();if(sequence!==searchSequence)return;
    const found=(Array.isArray(data.results)?data.results:[]).filter(item=>Number.isFinite(item.latitude)&&Number.isFinite(item.longitude)&&typeof item.name==='string');
    if(!found.length){setNotice(t('searchNone'));return}
    const list=$('#search-results');const heading=document.createElement('p');heading.textContent=t('searchChoices');list.append(heading);
    for(const item of found){const button=document.createElement('button');button.type='button';button.textContent=placeTitle(item);button.addEventListener('click',()=>{select({lat:item.latitude,lon:item.longitude,city:item.name,region:item.admin1||'',countryCode:item.country_code,country:item.country},null,12);$('#search').value='' });list.append(button)}
    list.hidden=false;setNotice(t('searchChoices'));
  }catch(error){if(error.name!=='AbortError'&&sequence===searchSequence)setNotice(t('searchError'))}finally{if(sequence===searchSequence)searchController=null}
});
$('#language').addEventListener('change',event=>{cancelPlaceSearch();const value=event.target.value;history.pushState(null,'',`/${value}/`);localize(value)});
window.addEventListener('popstate',()=>localize(readLang()));
$('#locate').addEventListener('click',()=>{if(!navigator.geolocation){setNotice(t('locateFail'));return}setNotice(t('locatePending'));navigator.geolocation.getCurrentPosition(({coords})=>select({lon:coords.longitude,lat:coords.latitude},t('locateSuccess')),()=>setNotice(t('locateFail')),{enableHighAccuracy:false,timeout:9000,maximumAge:300000})});
$('#view-map').addEventListener('click',showMap);$('#view-globe').addEventListener('click',showGlobe);
$('#zoom-in').addEventListener('click',()=>{if(state.view==='map'){state.map?.zoomIn();return}state.zoom=Math.min(GLOBE_ZOOM_MAX,state.zoom*1.2);draw()});$('#zoom-out').addEventListener('click',()=>{if(state.view==='map'){state.map?.zoomOut();return}state.zoom=Math.max(GLOBE_ZOOM_MIN,state.zoom/1.2);draw()});
stage.addEventListener('wheel',event=>{
  if(state.view==='map')return;
  event.preventDefault();
  const pixels=event.deltaY*(event.deltaMode===1?16:event.deltaMode===2?stage.clientHeight:1);
  state.zoom=Math.max(GLOBE_ZOOM_MIN,Math.min(GLOBE_ZOOM_MAX,state.zoom*Math.exp(-pixels*.0015)));
  draw();
},{passive:false});
canvas.addEventListener('pointerdown',event=>{canvas.setPointerCapture(event.pointerId);state.pointer={x:event.clientX,y:event.clientY,startX:event.clientX,startY:event.clientY};state.moved=false});
canvas.addEventListener('pointermove',event=>{if(!state.pointer)return;const dx=event.clientX-state.pointer.x,dy=event.clientY-state.pointer.y;if(Math.hypot(event.clientX-state.pointer.startX,event.clientY-state.pointer.startY)>5)state.moved=true;const radius=Math.min(stage.clientWidth*.43,stage.clientHeight*.46)*state.zoom;state.lon=wrap(state.lon-dx*90/radius);state.lat=Math.max(-85,Math.min(85,state.lat+dy*90/radius));state.pointer.x=event.clientX;state.pointer.y=event.clientY;draw()});
canvas.addEventListener('pointerup',event=>{if(!state.pointer)return;const moved=state.moved;state.pointer=null;if(moved)return;const box=canvas.getBoundingClientRect(),x=event.clientX-box.left-box.width/2,y=event.clientY-box.top-box.height/2,r=Math.min(stage.clientWidth*.43,stage.clientHeight*.46)*state.zoom;const rho=Math.hypot(x,y);if(rho>r)return;const hit=places.find(place=>{const point=project(place.lon,place.lat,r,box.width/2,box.height/2);return point.visible&&Math.hypot(point.x-box.width/2-x,point.y-box.height/2-y)<10});if(hit){select(hit);return}const c=Math.asin(Math.min(1,rho/r)),phi0=state.lat*deg;const lat=rho===0?state.lat:Math.asin(Math.cos(c)*Math.sin(phi0)-y*Math.sin(c)*Math.cos(phi0)/rho)/deg;const lon=rho===0?state.lon:state.lon+Math.atan2(x*Math.sin(c),rho*Math.cos(phi0)*Math.cos(c)+y*Math.sin(phi0)*Math.sin(c))/deg;select({lon:wrap(lon),lat})});
canvas.addEventListener('pointercancel',()=>{state.pointer=null});

new ResizeObserver(draw).observe(stage);localize(state.lang);
fetch('/api/stories').then(response=>{if(!response.ok)throw Error('catalog unavailable');return response.json()}).then(({stories})=>{state.published=Array.isArray(stories)?stories:[];places=storyPlaces(state.published);state.catalogStatus='ready';renderRecent();renderPlaces();renderResults();draw();startAtCountry();renderStoryMarkers()}).catch(()=>{state.catalogStatus='error';renderResults()});
fetch('/api/comments/regions').then(response=>response.ok?response.json():{comments:[]}).then(({comments})=>{state.regionalComments=Array.isArray(comments)?comments:[];if(state.selected)renderRegional(state.selected)}).catch(()=>{});

// Abertura: marcador no centro do país do visitante. O país vem da hospedagem (IP, sem pedir permissão);
// sem ele, da região do idioma do navegador; por fim, Brasil. Não substitui uma escolha já feita pelo visitante.
const visitorCountry=fetch('/api/geo').then(response=>response.ok?response.json():{}).then(data=>data.country).catch(()=>null).then(code=>{
  if(/^[A-Z]{2}$/.test(code||''))return code;
  for(const language of navigator.languages||[navigator.language]){const region=/^[a-z]{2,3}-([A-Z]{2})\b/i.exec(language||'')?.[1];if(region)return region.toUpperCase()}
  return 'BR'});
function startAtCountry(){visitorCountry.then(code=>{if(state.selected||state.catalogStatus==='loading')return;
  const country=state.countries.find(item=>item.code===code);
  if(country)select({lat:country.lat,lon:country.lon,countryCode:code,countryCenter:true});
  else if(state.atlasFailed&&places.length)select(places[0])})}
