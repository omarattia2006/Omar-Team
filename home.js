// ------ Toggle Navigation Menu ------
const navToggle = document.getElementById("navToggle");
const mainNav = document.getElementById("mainNav");

navToggle.addEventListener("click", () => {
  mainNav.classList.toggle("open");   // هتضيف كلاس اسمه open لما تضغط
});


// ------ Update Footer Year ------
const yearSpan = document.getElementById("year");
yearSpan.textContent = new Date().getFullYear();


// ------ Add to Cart Buttons ------
const cartButtons = document.querySelectorAll(".buy");

cartButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    alert("تم إضافة المنتج إلى العربة ✔");
  });
});


// ------ Smooth Scroll (اختياري لو عايزه) ------
const links = document.querySelectorAll('a[href^="#"]');

links.forEach(link => {
  link.addEventListener("click", function (e) {
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({
        behavior: "smooth",
        block: "start"
      });
    }
  });
});
// دالة لتحديث السنة في الفوتر
document.addEventListener('DOMContentLoaded', function() {
  // تحديث السنة
  document.getElementById('year').textContent = new Date().getFullYear();
  
  // تهيئة Dark Mode
  initDarkMode();
  
  // تكوين زر Dark Mode
  setupDarkModeToggle();
  
  // تكوين زر القائمة المنزلقة للشاشات الصغيرة
  setupMobileNav();
});

// وظيفة تهيئة Dark Mode
function initDarkMode() {
  // التحقق من التفضيل المحفوظ
  const savedMode = localStorage.getItem('darkMode');
  
  // التحقق من تفضيل النظام
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  
  // تطبيق الوضع الليلي إذا كان محفوظاً أو إذا كان تفضيل النظام
  if (savedMode === 'enabled' || (!savedMode && prefersDark)) {
    document.body.classList.add('dark-mode');
    localStorage.setItem('darkMode', 'enabled');
  }
}

// وظيفة إعداد زر Dark Mode
function setupDarkModeToggle() {
  const darkModeToggle = document.getElementById('darkModeToggle');
  
  if (darkModeToggle) {
    darkModeToggle.addEventListener('click', function() {
      // تبديل وضع Dark Mode
      document.body.classList.toggle('dark-mode');
      
      // حفظ التفضيل في localStorage
      if (document.body.classList.contains('dark-mode')) {
        localStorage.setItem('darkMode', 'enabled');
      } else {
        localStorage.setItem('darkMode', 'disabled');
      }
      
      // إضافة تأثير للزر عند النقر
      this.style.transform = 'scale(0.9)';
      setTimeout(() => {
        this.style.transform = 'scale(1)';
      }, 150);
    });
  }
}

// وظيفة إعداد القائمة المنزلقة للشاشات الصغيرة
function setupMobileNav() {
  const navToggle = document.getElementById('navToggle');
  const mainNav = document.getElementById('mainNav');
  
  if (navToggle && mainNav) {
    navToggle.addEventListener('click', function() {
      mainNav.classList.toggle('show');
      this.setAttribute('aria-label', 
        mainNav.classList.contains('show') ? 'إغلاق القائمة' : 'فتح القائمة');
    });
    
    // إغلاق القائمة عند النقر على رابط
    const navLinks = mainNav.querySelectorAll('a');
    navLinks.forEach(link => {
      link.addEventListener('click', function() {
        mainNav.classList.remove('show');
        navToggle.setAttribute('aria-label', 'فتح القائمة');
      });
    });
  }
}