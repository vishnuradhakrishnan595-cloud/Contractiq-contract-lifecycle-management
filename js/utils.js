const Utils={
  fmtDate(d){if(!d)return '—';const x=new Date(d+'T00:00:00');return isNaN(x)?'—':x.toLocaleDateString('en-US',{month:'short',day:'numeric',year:'numeric'})},
  fmtMoney(v,c='USD'){return new Intl.NumberFormat('en-US',{style:'currency',currency:c,maximumFractionDigits:0}).format(Number(v)||0)},
  escape(s){return String(s??'').replace(/[&<>'"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;',"'":'&#39;','"':'&quot;'}[c]))},
  slug(s){return String(s).toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')},
  uid(prefix){return prefix+'-'+Date.now().toString(36)+'-'+Math.random().toString(36).slice(2,7)},
  statusClass(s){return 'status-'+Utils.slug(s||'')},
  modal(title,body,footer='',size=''){document.getElementById('modalRoot').innerHTML=`<div class="modal-backdrop"><div class="modal ${size}"><div class="modal-header"><h2>${title}</h2><button class="icon-btn modal-close" data-close-modal><i data-lucide="x"></i></button></div><div class="modal-body">${body}</div>${footer?`<div class="modal-footer">${footer}</div>`:''}</div></div>`;lucide.createIcons();document.querySelector('[data-close-modal]').onclick=()=>Utils.closeModal()},
  closeModal(){document.getElementById('modalRoot').innerHTML=''},
  toast(message,type='success'){const el=document.createElement('div');el.className=`toast ${type}`;el.innerHTML=`<i data-lucide="${type==='success'?'circle-check':'circle-alert'}"></i><span>${Utils.escape(message)}</span>`;document.getElementById('toastRoot').appendChild(el);lucide.createIcons();setTimeout(()=>el.remove(),3200)},
  confirm(title,message,onConfirm){Utils.modal(title,`<p style="color:#667085;line-height:1.6">${message}</p>`,'<button class="btn" data-close-modal>Cancel</button><button class="btn btn-danger-solid" id="confirmAction">Confirm</button>','modal-sm');document.querySelector('[data-close-modal]').onclick=()=>Utils.closeModal();document.getElementById('confirmAction').onclick=()=>{Utils.closeModal();onConfirm()}},
  icon(name,size=16){return `<i data-lucide="${name}" style="width:${size}px;height:${size}px"></i>`},
  daysFromToday(date){const d=new Date(date+'T00:00:00'),now=new Date();now.setHours(0,0,0,0);return Math.ceil((d-now)/86400000)}
};