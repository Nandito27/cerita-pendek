alert("Cerita pendek dari udin");
    const form = document.getElementById("ddd")
    const hasil = document.getElementById("show")
    form.addEventListener("submit", function(show) {
      show.preventDefault();
      
      hasil.innerHTML = `
      <h1>CERITA SEHARI</h1>

    <h2>Pagi</h2>
    <p>
       Dipagi hari saat alaram berdering keras, terbangun seorang anak bernama ${nama}, ${nama} yang terbangun lalu bersiap mandi untuk berangkat sekolah.
    </p>
<h2>Siang</h2>
    <p>
      Siang hari saat ${nama} di sekolah ia berniat ke kantin untuk istirahat, tapi sialnya uang yang dia bawa hilang dari kantong bajunya, lantas ia mengurungkan niatnya untuk jajan/makan di kantin.
    </p>
<h2>Sore</h2>
    <p>
       Hari makin sore jam pulang sekolah makin dekat, ${nama} yang saat itu sudah lapar tidak sabar ingin cepat-cepat pulang. tidak lama kemudian bel sekolah berbunyi menandakan usai nya pembelajaran, ${nama} yang sudah tidak sabar langsung berlari dari kelasnya menuju gerbang sekolah yang terbuka.
    </p>
    <h2 id="ppp">Kesimpulan</h2>
    <p>
      Kalo cerita ini tembus 1 juta like, kita akan lanjut part 2 ya gaes
    </p>
      `
    });
    
let aku = "Nandito";
document.write("Pembuat cerita: "+aku+"<br>");
var nama = prompt("Udin");