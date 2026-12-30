const COPY_FEEDBACK_MS = 1800;

async function copyPhoneNumber(button){
 const originalHtml=button.innerHTML;
 try{await navigator.clipboard.writeText(button.dataset.copy);button.textContent="คัดลอกแล้ว ✓";}
 catch(error){button.textContent="คัดลอกไม่สำเร็จ";}
 setTimeout(()=>{button.innerHTML=originalHtml;},COPY_FEEDBACK_MS);
}

document.addEventListener("click",event=>{const button=event.target.closest("[data-copy]");if(button)copyPhoneNumber(button);});
