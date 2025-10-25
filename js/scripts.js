// تفاعل بسيط: إظهار/إخفاء القائمة عند الضغط (RTL مدعوم) - يضيف جاذبية واستجابة للأجهزة الصغيرة
document.addEventListener('DOMContentLoaded', function(){
    // الحصول على عناصر الزر والقائمة من HTML
    const toggle = document.getElementById('navToggle');
    const navList = document.getElementById('navList');
    
    // التحقق من وجود الزر قبل إضافة الحدث (للأمان)
    if(toggle){
        // إضافة حدث النقر للزر
        toggle.addEventListener('click', function(){
            // قراءة حالة aria-expanded الحالية (للوصولية)
            const expanded = this.getAttribute('aria-expanded') === 'true';
            // تبديل الحالة (true إلى false أو العكس)
            this.setAttribute('aria-expanded', !expanded);
            // تبديل الكلاس 'hidden' لإظهار/إخفاء القائمة (يغطي التفاعل الجذاب)
            navList.classList.toggle('hidden');
        });
    }

    // إضافة تفاعل بسيط: إخفاء/إظهار أقسام عند النقر على العناوين - يجعل الموقع أكثر تفاعلاً وجاذبية للطلاب
    // تحديد جميع عناوين البطاقات (h2 داخل .card)
    document.querySelectorAll('.card h2').forEach(h => {
        // تغيير المؤشر إلى pointer للإشارة إلى التفاعل
        h.style.cursor = 'pointer';
        // إضافة حدث النقر لكل عنوان
        h.addEventListener('click', () => {
            // الحصول على العنصر الأب (البطاقة)
            const section = h.parentElement;
            // البحث عن الفقرة أو الرسم أو الفيديو أو القائمة داخل البطاقة
            const para = section.querySelector('p, .diagram, .video-wrapper, ul');
            // إذا لم يوجد عنصر، لا تفعل شيئًا
            if(!para) return;
            // تبديل الإظهار/الإخفاء (none إلى '' أو العكس) - يضيف تفاعلاً ديناميكيًا
            para.style.display = (para.style.display === 'none') ? '' : 'none';
            // هذا التفاعل يضيف بعدًا ديناميكيًا للموقع، مما يجعله أكثر ملاءمة لطلاب مقرر الوسائط المتعددة
const navToggle = document.getElementById('navToggle');
const navList = document.getElementById('navList');

navToggle.addEventListener('click', () => {
navList.classList.toggle('hidden');
const expanded = navToggle.getAttribute('aria-expanded') === 'true';
navToggle.setAttribute('aria-expanded', !expanded);
});
        });
    });
});
