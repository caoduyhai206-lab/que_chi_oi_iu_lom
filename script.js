const t=`Này em...

Anh không biết vì sao hôm nay em buồn.
Nhưng anh muốn em biết rằng dù chuyện gì xảy ra, anh vẫn luôn ở đây.

Em không cần phải cố tỏ ra mạnh mẽ.
Nếu mệt thì cứ nghỉ, nếu buồn thì cứ dựa vào anh.

Chúc em sớm mỉm cười lại nhé ❤️`;let i=0;function type(){if(i<t.length){text.textContent+=t[i++];setTimeout(type,30)}}type();function love(){msg.innerHTML="<h2>Anh sẽ luôn ở bên em ❤️</h2>";for(let i=0;i<120;i++){let h=document.createElement("div");h.className="heart";h.innerHTML="❤️";h.style.left=Math.random()*100+"vw";h.style.fontSize=(18+Math.random()*18)+"px";h.style.animationDuration=(3+Math.random()*3)+"s";document.body.appendChild(h);setTimeout(()=>h.remove(),7000)}}