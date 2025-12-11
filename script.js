// script.js - form validation and interactions for Al-Sayyid Ahmed Ironworks
document.addEventListener('DOMContentLoaded', function(){
  const contactForm = document.getElementById('contactForm');
  if(contactForm){
    contactForm.addEventListener('submit', function(e){
      e.preventDefault();
      const name = document.getElementById('name');
      const email = document.getElementById('email');
      const phone = document.getElementById('phone');
      const message = document.getElementById('message');
      let valid = true;

      // clear
      document.querySelectorAll('.error').forEach(el=>el.classList.remove('error'));

      if(!name.value.trim()){ valid = false; name.classList.add('error'); }
      if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)){ valid = false; email.classList.add('error'); }
      if(phone.value && phone.value.trim().length < 6){ valid = false; phone.classList.add('error'); }
      if(!message.value.trim()){ valid = false; message.classList.add('error'); }

      if(!valid){
        // small shake
        contactForm.classList.remove('bad');
        void contactForm.offsetWidth;
        contactForm.classList.add('bad');
        return;
      }

      // simulate submit
      const submitBtn = document.getElementById('submitBtn');
      submitBtn.disabled = true; submitBtn.textContent = 'جاري الإرسال...';
      setTimeout(()=>{
        alert('✅ تم إرسال الرسالة. سنعاود الاتصال بك قريباً.');
        contactForm.reset();
        submitBtn.disabled = false; submitBtn.textContent = 'أرسل الرسالة';
      },1200);
    });
  }
});

  // Order modal & API integration
  const orderBtn = document.getElementById('orderBtn');
  const orderModal = document.getElementById('orderModal');
  const orderCancel = document.getElementById('orderCancel');
  const orderForm = document.getElementById('orderForm');

  function openOrderModal(){
    if(orderModal){ orderModal.style.display = 'flex'; orderModal.setAttribute('aria-hidden','false'); }
  }
  function closeOrderModal(){
    if(orderModal){ orderModal.style.display = 'none'; orderModal.setAttribute('aria-hidden','true'); }
  }

  if(orderBtn){ orderBtn.addEventListener('click', openOrderModal); }
  if(orderCancel){ orderCancel.addEventListener('click', closeOrderModal); }

  if(orderForm){
    orderForm.addEventListener('submit', function(e){
      e.preventDefault();
      const name = document.getElementById('order_name');
      const phone = document.getElementById('order_phone');
      const email = document.getElementById('order_email');
      const details = document.getElementById('order_details');

      // simple validation
      if(!name.value.trim() || !details.value.trim()){
        alert('الرجاء إدخال الاسم وتفاصيل الطلب');
        return;
      }

      const payload = {
        name: name.value.trim(),
        phone: phone.value.trim(),
        email: email.value.trim(),
        details: details.value.trim()
      };

      const submitBtn = document.getElementById('orderSubmit');
      submitBtn.disabled = true; submitBtn.textContent = 'جاري الإرسال...';

      fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      }).then(r=>r.json()).then(data=>{
        if(data && data.ok){
          alert('✅ تم إرسال الطلب بنجاح. رقم الطلب: ' + data.id);
          orderForm.reset();
          closeOrderModal();
        } else {
          alert('حدث خطأ أثناء إرسال الطلب. حاول مرة أخرى.');
        }
      }).catch(err=>{
        console.error(err);
        alert('خطأ في الاتصال بالخادم. تأكد من تشغيل الخادم.');
      }).finally(()=>{
        submitBtn.disabled = false; submitBtn.textContent = 'أرسل الطلب';
      });
    });
  }