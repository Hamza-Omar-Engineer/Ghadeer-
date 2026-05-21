// جافاسكريبت مبسط ونظيف للمناقشة والشرح

const popupBox = document.getElementById('popupBox');

/**
 * دالة فتح صندوق الشرح
 * تأخذ العنوان والنص الممررين من الـ HTML وتضعهما داخل الـ Modal ديناميكياً
 */
function openModal(title, text) {
    document.getElementById('modalTitle').innerText = title;
    document.getElementById('modalDesc').innerText = text;
    popupBox.classList.add('open'); // إضافة كلاس التفعيل للـ CSS
}

/**
 * دالة إغلاق صندوق الشرح
 */
function closeModal() {
    popupBox.classList.remove('open'); // إزالة كلاس التفعيل ليختفي الصندوق بسلاسة
}