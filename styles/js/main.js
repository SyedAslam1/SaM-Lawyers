
function toggleMenu(){
 const button=document.querySelector('.burger-button');
 const menu=document.querySelector('.menu');
 if(!button||!menu)return;
 button.setAttribute('aria-expanded','false');
 button.addEventListener('click',()=>{
  const open=menu.classList.toggle('active');
  button.setAttribute('aria-expanded',String(open));
 });
}

toggleMenu();
function toggleSubmenus(){
 document.querySelectorAll('.submenu-toggle').forEach(button=>{
  button.setAttribute('aria-expanded','false');
  button.addEventListener('click',event=>{
   event.preventDefault();
   const submenu=button.nextElementSibling;
   if(!submenu)return;
   const open=submenu.classList.toggle('active');
   button.setAttribute('aria-expanded',String(open));
  });
 });
}

toggleSubmenus();
const slides=document.querySelectorAll('.slide');
const dots=document.querySelectorAll('.dot');
let currentSlide=0;
function showSlide(index){
 if(!slides.length||index<0||index>=slides.length)return;
 slides.forEach((slide,i)=>{
  slide.classList.toggle('active',i===index);
  slide.setAttribute('aria-hidden',String(i!==index));
  slide.querySelectorAll('a').forEach(a=>a.tabIndex=i===index?0:-1);
 });
 dots.forEach((dot,i)=>{
  dot.classList.toggle('active-dot',i===index);
  if(i===index)dot.setAttribute('aria-current','true');
  else dot.removeAttribute('aria-current');
 });
 currentSlide=index;
}
if(slides.length){
 showSlide(0);
 dots.forEach((dot,i)=>dot.addEventListener('click',()=>showSlide(i)));
 if(slides.length>1 && !window.matchMedia('(prefers-reduced-motion: reduce)').matches){
  setInterval(()=>showSlide((currentSlide+1)%slides.length),5000);
 }
}

// Mobile footer actions
const footerButtons=document.querySelectorAll('.footer-buttons');
footerButtons.forEach(button=>button.addEventListener('click',()=>{
 const label=button.textContent.trim();
 if(label==='Call')window.location.href='tel:012345678900';
 if(label==='Ask Us')window.location.href='contact-us.html';
 if(label==='Menu')document.querySelector('.burger-button')?.click();
}));
