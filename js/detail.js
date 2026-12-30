
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const money=n=>new Intl.NumberFormat("th-TH").format(n||0);
async function loadDetail(){
 const id=new URLSearchParams(location.search).get("id"),root=document.querySelector("#detailRoot");
 try{
  const r=await fetch("data/properties.json");if(!r.ok)throw Error();const items=await r.json(),p=items.find(x=>x.id===id);
  if(!p){root.innerHTML='<div class="not-found"><h2>ไม่พบประกาศนี้</h2><a href="index.html#listings">← กลับไปดูประกาศทั้งหมด</a></div>';return;}
  const loc=[p.subdistrict,p.district,p.province].filter(Boolean).join(" · "),map=p.mapUrl||"https://www.google.com/maps/search/?api=1&query="+encodeURIComponent([p.subdistrict,p.district,p.province,"ประเทศไทย"].join(" "));
  const status=p.status==="reserved"?"จองแล้ว":p.status==="sold"?"ขายแล้ว":"พร้อมขาย";
  const photoSources=p.media?p.media.filter(m=>m.type==="image").map(m=>m.src):(p.images||[]);
  const images=photoSources.map((src,i)=>`<img src="${esc(src)}" alt="${esc(p.title)} ภาพ ${i+1}">`).join("");
  const area=esc(areaText(p)||"สอบถามเพิ่มเติม");
  const localVideo=(p.media||[]).find(m=>m.type==="video");
  const facebookSrc=(p.media||[]).find(m=>m.type==="facebook")?.src||p.facebookUrl;
  const localVideoFrame=localVideo?`<div class="detail-video"><video controls playsinline preload="metadata" src="${esc(localVideo.src)}"></video></div>`:"";
  const facebookFrame=facebookSrc?`<div class="detail-video">${facebookEmbedMarkup(facebookSrc)}</div><a class="detail-facebook detail-facebook-open" href="${esc(facebookSrc)}" target="_blank" rel="noopener">ดูคลิปบน Facebook ↗</a>`:"";
  const video=localVideoFrame+facebookFrame;
  root.innerHTML=`<a class="back-link" href="index.html#listings">← กลับไปประกาศทั้งหมด</a><div class="detail-layout"><div><div class="detail-gallery">${video}${images||'<div class="detail-photo"></div>'}</div><div class="detail-description"><div class="eyebrow dark"><span></span> PROPERTY DETAILS</div><h2>รายละเอียดที่ดิน</h2><p>${esc(p.description||"สอบถามรายละเอียดเพิ่มเติมได้กับทีมงาน GoodPlot")}</p><h3>จุดเด่นของที่ดิน</h3><ul>${(p.features||[]).map(x=>`<li>${esc(x)}</li>`).join("")}</ul><a class="map-button" href="${map}" target="_blank" rel="noopener">⌖ เปิดตำแหน่งบน Google Maps ↗</a></div></div><aside class="detail-panel"><span class="status ${p.status==="reserved"?"reserved":p.status==="sold"?"sold":""}">${status}</span><div class="card-location">⌖ ${esc(loc)}</div><h1>${esc(p.title)}</h1><div class="detail-price">฿${money(p.pricePerRai)} <small>${priceSuffix(p)}</small></div><div class="detail-facts"><div><small>จังหวัด</small><b>${esc(p.province)}</b></div><div><small>อำเภอ</small><b>${esc(p.district)}</b></div><div><small>ขนาดพื้นที่</small><b>${area}</b></div><div><small>รหัสประกาศ</small><b>${esc(p.id)}</b></div></div><h3 class="contact-heading">สนใจแปลงนี้ใช่ไหม?</h3><p class="contact-hint">สอบถามข้อมูลเพิ่มเติม หรือนัดหมายเข้าชมพื้นที่ได้เลย</p>${phoneRow("โทรหาอาติ๋ว · 064-163-8964","0641638964")}${phoneRow("โทรหานิว · 097-242-9655","0972429655")}<a class="detail-line" href="https://line.me/R/ti/p/~jiralux1234" target="_blank" rel="noopener">สอบถาม / จอง / นัดชมผ่าน LINE ↗</a><a class="detail-map" href="${map}" target="_blank" rel="noopener">ดูแผนที่และเส้นทาง ↗</a>${p.facebookUrl?`<a class="detail-facebook" href="${esc(p.facebookUrl)}" target="_blank" rel="noopener">ดูโพสต์ต้นฉบับบน Facebook ↗</a>`:""}</aside></div>`;
 }catch(e){root.innerHTML='<div class="not-found"><h2>โหลดข้อมูลไม่สำเร็จ</h2><p>กรุณาเปิดเว็บไซต์ผ่านเว็บโฮสติ้ง</p></div>';}
}
function phoneRow(label,number){return `<div class="phone-row"><a class="detail-call" href="tel:${number}">${label}</a><button type="button" class="copy-phone" data-copy="${number}">คัดลอกเบอร์</button></div>`;}
loadDetail();
