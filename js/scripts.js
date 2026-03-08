// Lightweight scripts: image lightbox + video modal
document.addEventListener('click', function(e){
  // open video modal
  if(e.target.matches('[data-video-open]')){
    e.preventDefault();
    const src = e.target.getAttribute('data-video-src');
    openVideoModal(src);
  }
  // open image modal
  if(e.target.matches('[data-image-open]') || e.target.closest('[data-image-open]')){
    e.preventDefault();
    const el = e.target.closest('[data-image-open]');
    const src = el.getAttribute('data-image-src');
    const caption = el.getAttribute('data-image-caption') || '';
    openImageModal(src, caption);
  }
});

function openVideoModal(src){
  let modal = document.getElementById('video-modal');
  if(!modal){
    modal = document.createElement('div');
    modal.id = 'video-modal';
    modal.innerHTML = '<div class="vm-inner"><button id="vm-close">إغلاق</button><video controls id="vm-player" width="800"></video></div>';
    document.body.appendChild(modal);
    document.getElementById('vm-close').addEventListener('click', closeVideoModal);
  }
  const player = document.getElementById('vm-player');
  player.src = src;
  modal.classList.add('open');
}

function closeVideoModal(){
  const modal = document.getElementById('video-modal');
  if(modal){
    const player = document.getElementById('vm-player');
    player.pause(); player.src = '';
    modal.classList.remove('open');
  }
}

// Close modal on ESC
document.addEventListener('keydown', function(e){ if(e.key==='Escape') closeVideoModal(); });

/* Image modal */
function openImageModal(src, caption){
  let modal = document.getElementById('image-modal');
  if(!modal){
    modal = document.createElement('div');
    modal.id = 'image-modal';
    modal.innerHTML = '<div class="im-inner"><button id="im-close">إغلاق</button><figure><img id="im-img" alt=""/><figcaption id="im-cap"></figcaption></figure></div>';
    document.body.appendChild(modal);
    document.getElementById('im-close').addEventListener('click', closeImageModal);
    modal.addEventListener('click', function(ev){ if(ev.target===modal) closeImageModal(); });
  }
  const img = document.getElementById('im-img');
  const cap = document.getElementById('im-cap');
  img.src = src; cap.textContent = caption;
  modal.classList.add('open');
}
function closeImageModal(){
  const modal = document.getElementById('image-modal');
  if(modal){ modal.classList.remove('open'); const img = document.getElementById('im-img'); if(img) img.src=''; }
}

// close image modal on ESC as well
document.addEventListener('keydown', function(e){ if(e.key==='Escape') closeImageModal(); });
