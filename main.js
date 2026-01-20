function proses() {
  const JUMLAH_SISWA = 10
  
  let total = 0
  let lulus = 0
  let tidaklulus = 0
  let output = ''
  
  // LOOP UTAMA
  for (let i = 1; i <= JUMLAH_SISWA; i++){
    let nilai = Number(prompt('Masukan nilai siswa ke- ' +i))
    total += nilai 
    
    if (nilai >= 75) {
      output += "siswa ke-"+ i + ":" + nilai + "(LULUS)<br>";
      Lulus++;
    }else{
      output += "siswa ke-" + i + ":" + "(TIDAK LULUS)<br>";
      tidakLulus++;
     }
     }
let rata = total / JUMLAH_SISWA;

  output += `
  <div class="ringkasan">
    total nilai: ${total}<br>
    Rata-rata: ${rata.toFixed(2)}<br>
    Jumlah lulus: ${lulus}<br>
    Jumlah tidak lulus: ${tidakLulus}
    </div>
    `;
    document.getElementById("hasil").innerHTML = output;
}


