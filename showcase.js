(function(){
  const grid=document.getElementById('showcase-grid');
  const tpl=document.getElementById('showcase-card');
  if(!grid||!tpl)return;
  const items = portfolio.slice(0, 3);
  items.forEach(function(item){
    const node=tpl.content.firstElementChild.cloneNode(true);
    const img=node.querySelector('img');
    img.src=item.image;
    img.style.objectPosition=item.position;
    img.alt=item.alt;
    node.querySelector('.showcase-tag').textContent=item.imageType;
    node.href='project.html?project='+encodeURIComponent(item.id);
    node.querySelector('.showcase-name').textContent=item.name||'';
    node.querySelector('.showcase-sector').textContent='Sector ' + item.sector + ', Jolshiri';
    node.querySelector('.showcase-status').textContent=item.status||'';
    grid.appendChild(node);
  });
  document.querySelector('#showcase').hidden=!items.length;
})();
