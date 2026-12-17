// 하위 페이지 내비: 현재 페이지 메뉴 아래로 파란 표시를 옮긴다
{
const on=document.querySelector('.pill a.on'),ind=document.querySelector('.ind');
const place=()=>{if(on&&ind&&on.offsetParent){ind.style.left=on.offsetLeft+'px';ind.style.width=on.offsetWidth+'px'}};
place();addEventListener('resize',place);document.fonts&&document.fonts.ready.then(place);
}
