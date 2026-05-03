
function toggleDetails(id) {
    var row = document.getElementById(id);

    if (row.style.display === "none" || row.style.display === "") {
        row.style.display = "table-row";
    } else {
        row.style.display = "none";
    }
}

function validateForm() {
    var name = document.getElementById("name").value;
    var account = document.getElementById("account").value;

    var nameRegex = /^[A-Za-z]+\s[A-Za-z]+$/;
    if (!nameRegex.test(name)) {
        alert("الاسم يجب أن يكون بالإنكليزية (اسم وكنية)");
        return false;
    }

    if (account.length !== 6 || isNaN(account)) {
        alert("رقم الحساب يجب أن يتكون من 6 أرقام فقط");
        return false;
    }


    var phoneRegex = /^09\d{8}$/;
    if (!phoneRegex.test(phone)) {
        alert("رقم الموبايل غير صحيح (يجب أن يبدأ بـ 09 ويتكون من 10 أرقام)");
        return false;
    }

    alert("تم تأكيد طلبك بنجاح!\nالمجموع: 110,000 ل.س\nالضريبة (10%): 11,000 ل.س\nالصافي المطلوب: 99,000 ل.س");
    return true;
}