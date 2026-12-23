const menu=document.querySelector('#menu');
const nav=document.querySelector('#navigation');
menu.addEventListener('click',()=>{const opened=nav.classList.toggle('is-open');menu.setAttribute('aria-expanded',String(opened));menu.setAttribute('aria-label',opened?'關閉選單':'開啟選單');});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('is-open');menu.setAttribute('aria-expanded','false');menu.setAttribute('aria-label','開啟選單');}));
const offers={
welcome:{eyebrow:"NEW CLIENT · 新客限定",title:"從臉到身的全方位放鬆",content:`<p class="dialog-price">NT$3,288</p><p>新客限定，三項各 60 分鐘，共 180 分鐘。</p><ul><li>臉部水飛梭 60 分鐘</li><li>身體放鬆磁刷＋手技 60 分鐘</li><li>岩盤浴 60 分鐘</li></ul><h3>兩人同行禮遇</h3><p>兩人同行每人再減 NT$100，平均每人 NT$3,188。</p>`},
winter:{eyebrow:"WINTER CARE · 冬季完美祭",title:"冬季完美祭",content:`<h3>薑黃拓包 · 暖身補元氣</h3><p>15 分鐘，冬季限定體驗價 NT$399。薑黃溫熱拓包搭配身體舒緩放鬆。</p><h3>岩盤浴 · 2026 最後暖心禮</h3><p>購買此活動即贈 5 堂。</p><table class="dialog-rates"><thead><tr><th>方案</th><th>每堂價格</th></tr></thead><tbody><tr><td>30 堂</td><td>NT$600</td></tr><tr><td>50 堂</td><td>NT$500</td></tr><tr><td>100 堂</td><td>NT$400</td></tr></tbody></table><h3>養膚三合一 · 淨透亮</h3><p>70 分鐘，冬季感恩限定價 NT$1,899。水飛梭＋液態皮秒＋IPL 150 發。設備與適用條件請先向門市諮詢。</p>`},
anniversary:{eyebrow:"10TH ANNIVERSARY · 十週年慶",title:"十週年慶・寵愛加碼",content:`<h3>尊榮來店禮</h3><p>每進店做課程即贈質感擴香石乙份，款式香味隨機，數量有限贈完為止。</p><h3>十全十美 骰子樂</h3><p>單筆消費滿 NT$10,000 可參加乙次；依活動規則享指定課程、水漾／微分子系列產品換購優惠，海報公告為原價 6 折換購。</p><h3>進店做課程 · 寵愛加碼</h3><ul><li>滿 3 次：加贈水漾系列旅行組乙組。</li><li>滿 6 次：加贈水漾系列／微分子系列頂級保養品任選乙瓶。</li></ul><h3>竹SPA獨家專屬</h3><p>首爾「核心天后」盆底肌密 × 曲線肌塑計畫，以及韓國清潭洞星級同款「光感無瑕套組」。詳細課程與適用內容請洽門市。</p>`}
};
const offerDialog=document.querySelector('#offer-dialog');
document.querySelectorAll('[data-offer]').forEach(button=>button.addEventListener('click',()=>{
 const offer=offers[button.dataset.offer];
 document.querySelector('#dialog-eyebrow').textContent=offer.eyebrow;
 document.querySelector('#dialog-title').textContent=offer.title;
 document.querySelector('#dialog-content').innerHTML=offer.content;
 offerDialog.showModal();
}));
offerDialog.querySelector('.close-poster').addEventListener('click',()=>offerDialog.close());
document.querySelector('#close-details').addEventListener('click',()=>offerDialog.close());
offerDialog.addEventListener('click',event=>{if(event.target===offerDialog)offerDialog.close()});
