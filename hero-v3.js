const introScene=document.querySelector('.intro-scroll');
const introReduced=matchMedia('(prefers-reduced-motion: reduce)');
let introScheduled=false;
function updateIntro(){introScheduled=false;const stage=introScene.querySelector('.intro-stage');const range=Math.max(1,introScene.offsetHeight-stage.offsetHeight);const progress=introReduced.matches?1:Math.max(0,Math.min(1,-introScene.getBoundingClientRect().top/range));const smooth=t=>{t=Math.max(0,Math.min(1,t));return t*t*(3-2*t)};introScene.style.setProperty('--intro-progress',smooth(progress/.82));introScene.style.setProperty('--intro-title-opacity',1-smooth((progress-.2)/.38));introScene.style.setProperty('--intro-message-opacity',smooth((progress-.32)/.42))}
function requestIntro(){if(!introScheduled){introScheduled=true;requestAnimationFrame(updateIntro)}}
addEventListener('scroll',requestIntro,{passive:true});addEventListener('resize',requestIntro);introReduced.addEventListener('change',requestIntro);updateIntro();
