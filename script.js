
const passwordInput = document.getElementById("password");
const lengthInput = document.getElementById("length");
const lengthValue = document.getElementById("lengthValue");

const uppercase = document.getElementById("uppercase");
const lowercase = document.getElementById("lowercase");
const numbers = document.getElementById("numbers");
const symbols = document.getElementById("symbols");

const generateBtn = document.getElementById("generateBtn");
const copyBtn = document.getElementById("copyBtn");
const strengthText = document.getElementById("strength");

// Uzunluk güncelleme
lengthInput.addEventListener("input", () => {
    lengthValue.textContent = lengthInput.value;
});

// Şifre oluşturma
generateBtn.addEventListener("click", () => {

    let characters = "";

    if (uppercase.checked) characters += "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    if (lowercase.checked) characters += "abcdefghijklmnopqrstuvwxyz";
    if (numbers.checked) characters += "0123456789";
    if (symbols.checked) characters += "!@#$%^&*()_+-=";

    if (characters.length === 0) {
        alert("En az bir seçenek seçmelisin!");
        return;
    }

    const length = Number(lengthInput.value);
    const randomValues = new Uint32Array(length);
    crypto.getRandomValues(randomValues);

    let password = "";

    for (let i = 0; i < length; i++) {
        password += characters[randomValues[i] % characters.length];
    }

    passwordInput.value = password;

    checkStrength(password);
});

// Güvenlik seviyesi
function checkStrength(password) {

    let score = 0;

    if (password.length >= 8) score++;
    if (/[A-Z]/.test(password)) score++;
    if (/[a-z]/.test(password)) score++;
    if (/[0-9]/.test(password)) score++;
    if (/[^A-Za-z0-9]/.test(password)) score++;

    if (score <= 2) {
        strengthText.textContent = "Güvenlik: Zayıf";
        strengthText.style.color = "red";
    } else if (score <= 4) {
        strengthText.textContent = "Güvenlik: Orta";
        strengthText.style.color = "orange";
    } else {
        strengthText.textContent = "Güvenlik: Güçlü";
        strengthText.style.color = "green";
    }
}

// Kopyalama
copyBtn.addEventListener("click", async () => {

    if (!passwordInput.value) {
        alert("Önce şifre oluşturmalısın!");
        return;
    }

    try {
        await navigator.clipboard.writeText(passwordInput.value);
        copyBtn.textContent = "Kopyalandı!";
    } catch (error) {
        alert("Kopyalama başarısız oldu!");
    }
});
