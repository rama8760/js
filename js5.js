let input = document.getElementById("textInput");
let saveBtn = document.getElementById("saveBtn");
let deleteBtn = document.getElementById("deleteBtn");
let localDisplay = document.getElementById("localValue");
let sessionDisplay = document.getElementById("sessionValue");

// عرض البيانات المحفوظة عند تحميل الصفحة
window.onload = function() {
    localDisplay.innerText = localStorage.getItem("text") || "";
    sessionDisplay.innerText = sessionStorage.getItem("text") || "";
    input.value = localStorage.getItem("text") || "";
};

// -------------------
// Save Button
// -------------------
saveBtn.onclick = function() {
    let text = input.value;
    
    // حفظ في LocalStorage و SessionStorage
    localStorage.setItem("text", text);
    sessionStorage.setItem("text", text);

    // عرض القيم
    localDisplay.innerText = localStorage.getItem("text");
    sessionDisplay.innerText = sessionStorage.getItem("text");
};

// -------------------
// Delete Button
// -------------------
deleteBtn.onclick = function() {
    input.value = "";
    
    // حذف من LocalStorage و SessionStorage
    localStorage.removeItem("text");
    sessionStorage.removeItem("text");

    // تحديث العرض
    localDisplay.innerText = "";
    sessionDisplay.innerText = "";
};
