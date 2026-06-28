// =========================
// DATA LOGIN
// =========================

const namaBenar = "Alika";
const passwordBenar = "Akucantik";

// =========================
// LOGIN
// =========================

function login(){

    let nama = document.getElementById("nama").value.trim();
    let password = document.getElementById("password").value.trim();
    let error = document.getElementById("error");

    // Nama kosong
    if(nama === ""){
        error.innerHTML = "❌ Nama tidak boleh kosong!";
        return;
    }

    // Password kosong
    if(password === ""){
        error.innerHTML = "❌ Password tidak boleh kosong!";
        return;
    }

    // Login berhasil
    if(nama === namaBenar && password === passwordBenar){

        error.style.color = "green";
        error.innerHTML = "✅ Login Berhasil...";

        // Simpan nama
        localStorage.setItem("nama", nama);

        // Pindah halaman setelah 1 detik
        setTimeout(function(){

            window.location.href = "page1.html";

        },1000);

    }else{

        error.style.color = "red";
        error.innerHTML = "❌ Nama atau Password Salah!";

        // Password dikosongkan
        document.getElementById("password").value = "";
        document.getElementById("password").focus();

    }

}

// =========================
// ENTER = LOGIN
// =========================

document.addEventListener("keypress",function(e){

    if(e.key === "Enter"){
        login();
    }

});


// =========================
// CEK LOGIN
// =========================

function cekLogin(){

    if(localStorage.getItem("nama") == null){

        window.location.href="index.html";

    }

}


// =========================
// LOGOUT
// =========================

function logout(){

    localStorage.removeItem("nama");

    window.location.href="index.html";

}