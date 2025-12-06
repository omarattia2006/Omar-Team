// عناصر DOM
const password = document.getElementById("password");
const email = document.getElementById("email");
const emailError = document.getElementById("emailError");
const passError = document.getElementById("passError");

// عناصر الشروط
const len = document.getElementById("len");
const upper = document.getElementById("upper");
const lower = document.getElementById("lower");
const number = document.getElementById("number");
const special = document.getElementById("special");

// دالة تحديث حالة الشروط
password.addEventListener("input", () => {
    const value = password.value;

    // طول الباسورد
    value.length >= 8 ? setValid(len) : setInvalid(len);

    // حروف كبيرة
    /[A-Z]/.test(value) ? setValid(upper) : setInvalid(upper);

    // حروف صغيرة
    /[a-z]/.test(value) ? setValid(lower) : setInvalid(lower);

    // أرقام
    /\d/.test(value) ? setValid(number) : setInvalid(number);

    // رموز خاصة
    /[!@#$%^&*(),.?":{}|<>]/.test(value) ? setValid(special) : setInvalid(special);
});

// تغيير لون الشرط
function setValid(element) {
    element.classList.add("valid");
    element.classList.remove("invalid");
}

function setInvalid(element) {
    element.classList.add("invalid");
    element.classList.remove("valid");
}

// فاليوديشن الفورم
document.getElementById("registerForm").addEventListener("submit", function(e) {
    e.preventDefault();

    let valid = true;

    // فحص الإيميل
    if (!email.value.includes("@") || !email.value.includes(".")) {
        emailError.textContent = "من فضلك أدخل بريد إلكتروني صحيح";
        valid = false;
    } else {
        emailError.textContent = "";
    }

    // فحص الباسورد
    const passValue = password.value;
    if (passValue.length < 8 ||
        !/[A-Z]/.test(passValue) ||
        !/[a-z]/.test(passValue) ||
        !/\d/.test(passValue) ||
        !/[!@#$%^&*]/.test(passValue)) {
        
        passError.textContent = "كلمة المرور لا تحقق كل الشروط المطلوبة";
        valid = false;
    } else {
        passError.textContent = "";
    }

    if (valid) {
        document.getElementById("successMsg").textContent = "تم إنشاء الحساب بنجاح!";
    }
});