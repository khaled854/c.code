// إظهار المشروع المطلوب
function showProject(id) {
    document.querySelectorAll('.project').forEach(p => p.style.display = 'none');
    document.getElementById(id).style.display = 'block';
}

// المشروع 1: نظام الطلاب
function runStudent() {
    const name = document.getElementById('stu_name').value;
    const gpa = parseFloat(document.getElementById('stu_gpa').value);
    const color = document.getElementById('stu_color').value;
    const age = parseInt(document.getElementById('stu_age').value);

    let result = `Name: ${name}\nGPA: ${gpa}\n`;
    result += gpa > 2 ? "You can choose your studies\n" : "Call advisor soon\n";
    result += `Favorite color: ${color}\nAge: ${age}\n`;
    result += age >= 18 ? "Adult\n" : "Under 18\n";
    document.getElementById('stu_output').innerText = result;
}

// المشروع 2: متجر العصائر
function runJuice() {
    const name = document.getElementById('juice_name').value;
    const q = parseInt(document.getElementById('juice_quantity').value);
    const p = parseFloat(document.getElementById('juice_price').value);
    let total = q * p;
    if (q > 5) total *= 0.9;
    document.getElementById('juice_output').innerText = `Order for ${name}\nQuantity: ${q}\nPrice: ${p}\nTotal: ${total.toFixed(2)}`;
}

// المشروع 3: محول العملات
function runCurrency() {
    let amt = parseFloat(document.getElementById('cur_amount').value);
    let from = document.getElementById('cur_from').value.toUpperCase();
    let to = document.getElementById('cur_to').value.toUpperCase();
    let rate = 1;
    if (from == "USD" && to == "EGP") rate = 30;
    else if (from == "EGP" && to == "USD") rate = 0.033;
    else if (from == "EUR" && to == "EGP") rate = 32;
    else if (from == "EGP" && to == "EUR") rate = 0.031;
    document.getElementById('cur_output').innerText = `${amt} ${from} = ${(amt * rate).toFixed(2)} ${to}`;
}

// المشروع 4: آلة حاسبة بسيطة
function runCalculator() {
    let a = parseFloat(document.getElementById('calc_num1').value);
    let b = parseFloat(document.getElementById('calc_num2').value);
    let op = document.getElementById('calc_op').value;
    let res = 0;
    if (op == '+') res = a + b;
    else if (op == '-') res = a - b;
    else if (op == '*') res = a * b;
    else if (op == '/') res = a / b;
    document.getElementById('calc_output').innerText = `Result: ${res}`;
}

// المشروع 5: BMI
function runBMI() {
    let w = parseFloat(document.getElementById('bmi_weight').value);
    let h = parseFloat(document.getElementById('bmi_height').value);
    let bmi = w / (h * h);
    let msg = "";
    if (bmi < 18.5) msg = "Underweight";
    else if (bmi < 25) msg = "Normal";
    else msg = "Overweight";
    document.getElementById('bmi_output').innerText = `BMI: ${bmi.toFixed(2)}\n${msg}`;
}

// إظهار المشروع الأول افتراضيا
window.onload = function () {
    showProject('students');
};