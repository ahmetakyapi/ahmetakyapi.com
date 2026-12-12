/**
 * Sekme başına bir açılış. Ziyaretçi okumaya, kaydırmaya ya da gezinmeye
 * başlarsa perde hemen kalkar. Hash bağlantısı ve azaltılmış harekette
 * içerik ilk karede görünür. Depolama engelliyse de sayfa beklemez.
 * CSS'te imza 780 ms, perde 920–1320 ms, son giriş 1720 ms'de biter.
 */
export const INTRO_KEY = 'intro-seen'
export const INTRO_CLEAR_MS = 1900

const BOT_UA =
  'bot|crawl|spider|slurp|lighthouse|headless|preview|facebookexternalhit|embedly|whatsapp|telegram|discord|slack|vercel|pingdom|gtmetrix'

export const INTRO_SCRIPT = `(function(){try{
var s=window.sessionStorage,d=document.documentElement;
if(s.getItem("pause-loops"))d.dataset.motion="paused";
if(s.getItem("${INTRO_KEY}"))return;
s.setItem("${INTRO_KEY}","1");
if(navigator.webdriver||location.hash||/${BOT_UA}/i.test(navigator.userAgent)||matchMedia("(prefers-reduced-motion: reduce)").matches)return;
var events=["pointerdown","keydown","wheel","touchstart"];
function clear(){d.removeAttribute("data-intro");events.forEach(function(e){window.removeEventListener(e,clear)})}
d.setAttribute("data-intro","");
events.forEach(function(e){window.addEventListener(e,clear,{passive:true})});
setTimeout(clear,${INTRO_CLEAR_MS})
}catch(e){}})()`
