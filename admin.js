// admin.js - poll /api/orders and show table + notifications + search/filter
window.adminApp = (() => {
  const tableBody = document.querySelector('#ordersTable tbody');
  const badge = document.getElementById('badge');
  const status = document.getElementById('status');
  const notice = document.getElementById('notice');
  const ping = document.getElementById('ping');
  const searchInput = document.getElementById('searchInput');
  const totalCountEl = document.getElementById('totalCount');
  const todayCountEl = document.getElementById('todayCount');
  const unseenCountEl = document.getElementById('unseenCount');

  let allOrders = [];
  let lastId = 0;
  let unseen = 0;

  // Optional: set a short beep sound (base64 small beep) to play on new order
  const beepData = 'data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBIAAAABAAEAESsAACJWAAACABAAZGF0YQAAAAA=';
  try { ping.src = beepData; } catch(e){}

  function setStatus(text) { status.textContent = 'الاتصال: ' + text; }

  function escapeHtml(s){
    return String(s).replace(/[&<>"']/g, (c)=>({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":"&#39;" })[c]);
  }

  function getTodayCount(){
    const today = new Date().toISOString().split('T')[0];
    return allOrders.filter(r => r.created_at && r.created_at.startsWith(today)).length;
  }

  function updateStats(){
    totalCountEl.textContent = allOrders.length;
    todayCountEl.textContent = getTodayCount();
    unseenCountEl.textContent = unseen;
  }

  function renderOrders(rows){
    tableBody.innerHTML = '';
    if(!rows || rows.length === 0){
      tableBody.innerHTML = '<tr><td colspan="7" class="small">لا توجد طلبات</td></tr>';
      return;
    }
    for(const r of rows){
      const tr = document.createElement('tr');
      tr.innerHTML = `<td>${r.id}</td>
                      <td>${escapeHtml(r.name || '')}</td>
                      <td>${escapeHtml(r.phone || '')}</td>
                      <td>${escapeHtml(r.email || '')}</td>
                      <td style="max-width:200px;overflow:hidden;text-overflow:ellipsis">${escapeHtml(r.details || '')}</td>
                      <td>${escapeHtml(r.created_at || '')}</td>
                      <td><button class="btn-delete" onclick="window.adminApp.deleteOrder(${r.id})">حذف</button></td>`;
      tableBody.appendChild(tr);
    }
  }

  function filterOrders(query){
    const q = query.toLowerCase().trim();
    let filtered = allOrders;
    if(q){
      filtered = allOrders.filter(r => 
        (r.name && r.name.toLowerCase().includes(q)) ||
        (r.phone && r.phone.toLowerCase().includes(q)) ||
        (r.email && r.email.toLowerCase().includes(q))
      );
    }
    renderOrders(filtered);
  }

  async function fetchOrders(){
    try{
      const res = await fetch('/api/orders');
      if(!res.ok) throw new Error('Bad response');
      const data = await res.json();
      if(data && data.ok && Array.isArray(data.orders)){
        setStatus('متصّل');
        allOrders = data.orders;
        const query = searchInput.value.trim();
        filterOrders(query);
        const newest = data.orders.length ? data.orders[0].id : 0;
        if(newest > lastId){
          const delta = newest - lastId;
          unseen += delta > 0 ? delta : 1;
          lastId = newest;
          showNotification(delta);
        }
        updateStats();
        updateBadge();
      } else {
        setStatus('استجابة غير متوقعة');
      }
    }catch(err){
      console.error('fetchOrders', err);
      setStatus('انقطع');
    }
  }

  function updateBadge(){
    if(unseen > 0){
      badge.style.display = 'inline-block';
      badge.textContent = unseen;
    } else {
      badge.style.display = 'none';
    }
  }

  function showNotification(count){
    notice.innerHTML = `<div class="notify">وصل ${count} طلب جديد 🔔</div>`;
    try{ ping.currentTime = 0; ping.play().catch(()=>{}); }catch(e){}
    if(window.Notification && Notification.permission === 'granted'){
      new Notification('طلب جديد من معمل السيد أحمد', { body: `وصل ${count} طلب جديد` });
    } else if(window.Notification && Notification.permission !== 'denied'){
      Notification.requestPermission().then(p => { if(p === 'granted') new Notification('طلب جديد', { body: `وصل ${count} طلب جديد` }); });
    }
    setTimeout(()=>{ notice.innerHTML = ''; }, 6000);
  }

  async function deleteOrder(id){
    if(!confirm(`هل تريد حذف الطلب #${id}؟`)) return;
    try{
      const res = await fetch(`/api/orders/${id}`, { method: 'DELETE' });
      if(res.ok){
        allOrders = allOrders.filter(r => r.id !== id);
        const query = searchInput.value.trim();
        filterOrders(query);
        updateStats();
        notice.innerHTML = '<div class="notify" style="background:#d1fae5;color:#065f46">تم حذف الطلب بنجاح ✓</div>';
        setTimeout(()=>{ notice.innerHTML = ''; }, 4000);
      }
    }catch(err){
      console.error('Delete error', err);
      alert('فشل حذف الطلب');
    }
  }

  // initial load
  fetchOrders();
  // poll every 5 seconds
  setInterval(fetchOrders, 5000);

  // search filter
  searchInput.addEventListener('input', (e) => filterOrders(e.target.value));
  // click badge to mark as read
  badge.addEventListener('click', ()=>{ unseen = 0; updateBadge(); });

  return { filterOrders, deleteOrder };
})();
