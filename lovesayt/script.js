document.addEventListener('DOMContentLoaded',function(){
  const track=document.getElementById('slidesTrack');
  const slides=document.querySelectorAll('.slide');
  const prevBtn=document.getElementById('prevSlide');
  const nextBtn=document.getElementById('nextSlide');
  const dotsContainer=document.getElementById('sliderDots');
  const counterSpan=document.getElementById('slideCounter');
  const viewport=document.querySelector('.slider-viewport');
  let currentIndex=0;
  const totalSlides=slides.length;
  function goToSlide(index){
    if(index<0)index=totalSlides-1;
    if(index>=totalSlides)index=0;
    currentIndex=index;
    viewport.style.transform=`translateX(-${index*100}%)`;
    document.querySelectorAll('.dot').forEach((dot,i)=>{
      dot.classList.toggle('active',i===currentIndex);
    });
    if(counterSpan)counterSpan.textContent=(currentIndex+1)+' / '+totalSlides;
  }
  function createDots(){
    dotsContainer.innerHTML='';
    for(let i=0;i<totalSlides;i++){
      const dot=document.createElement('button');
      dot.className='dot';
      if(i===currentIndex)dot.classList.add('active');
      dot.setAttribute('data-index',i);
      dot.addEventListener('click',function(){
        goToSlide(parseInt(this.getAttribute('data-index')));
      });
      dotsContainer.appendChild(dot);
    }
  }
  prevBtn.addEventListener('click',()=>goToSlide(currentIndex-1));
  nextBtn.addEventListener('click',()=>goToSlide(currentIndex+1));
  createDots();
  goToSlide(0);
});


