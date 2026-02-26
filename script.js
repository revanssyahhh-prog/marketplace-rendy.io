// ===============================
// FLIP ANIMASI LOGIN - REGISTER
// ===============================
function flipCard() {
  document.getElementById("card").classList.toggle("flip");
}

// ===============================
// REGISTER
// ===============================
function register() {
  let username = document.getElementById("regUser").value.trim();
  let password = document.getElementById("regPass").value.trim();
  let message = document.getElementById("regMsg");

  if (username === "" || password === "") {
    message.innerHTML = "Registrasi Gagal (false)";
    message.style.color = "red";
    return;
  }

  // Simpan ke localStorage
  localStorage.setItem("username", username);
  localStorage.setItem("password", password);

  message.innerHTML = "Registrasi Berhasil (true)";
  message.style.color = "lime";

  // Reset input
  document.getElementById("regUser").value = "";
  document.getElementById("regPass").value = "";

  // Otomatis balik ke login setelah 1.5 detik
  setTimeout(() => {
    flipCard();
    message.innerHTML = "";
  }, 1500);
}

// ===============================
// LOGIN
// ===============================
function login() {
  let username = document.getElementById("loginUser").value.trim();
  let password = document.getElementById("loginPass").value.trim();
  let message = document.getElementById("loginMsg");

  let savedUser = localStorage.getItem("username");
  let savedPass = localStorage.getItem("password");

  if (username === savedUser && password === savedPass && username !== "") {
    message.innerHTML = "Login Berhasil (true)";
    message.style.color = "lime";

    // Redirect setelah 1.5 detik
    setTimeout(() => {
      window.location.href =
        "https://sites.google.com/view/www-beatingbransz-co-com?usp=sharing";
    }, 1500);
  } else {
    message.innerHTML = "Login Gagal (false)";
    message.style.color = "red";
  }
}

// ===============================
// ENTER KEY SUPPORT
// ===============================
document.addEventListener("keypress", function (e) {
  if (e.key === "Enter") {
    if (!document.getElementById("card").classList.contains("flip")) {
      login();
    } else {
      register();
    }
  }
});
