 let saldo = 1000000;

    function formatRupiah(angka) {
      return "Rp " + angka.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
    }

    function cekSaldo() {
      document.getElementById("input-area").innerHTML = "";
      document.getElementById("result").innerText = "Saldo Anda: " + formatRupiah(saldo);
    }

    function tarikTunai() {
      document.getElementById("input-area").innerHTML = `
        <input type="number" id="jumlah" placeholder="Masukkan jumlah tarik">
        <button onclick="prosesTarik()">Proses</button>
      `;
      document.getElementById("result").innerText = "";
    }

    function setorTunai() {
      document.getElementById("input-area").innerHTML = `
        <input type="number" id="jumlah" placeholder="Masukkan jumlah setor">
        <button onclick="prosesSetor()">Proses</button>
      `;
      document.getElementById("result").innerText = "";
    }

    function prosesTarik() {
      const jumlah = parseInt(document.getElementById("jumlah").value);
      if (isNaN(jumlah) || jumlah <= 0) {
        document.getElementById("result").innerText = "Jumlah tidak valid.";
      } else if (jumlah > saldo) {
        document.getElementById("result").innerText = "Saldo tidak cukup.";
      } else {
        saldo -= jumlah;
        document.getElementById("result").innerText = `Berhasil tarik tunai ${formatRupiah(jumlah)}. Sisa saldo: ${formatRupiah(saldo)}`;
      }
    }

    function prosesSetor() {
      const jumlah = parseInt(document.getElementById("jumlah").value);
      if (isNaN(jumlah) || jumlah <= 0) {
        document.getElementById("result").innerText = "Jumlah tidak valid.";
      } else {
        saldo += jumlah;
        document.getElementById("result").innerText = `Berhasil setor tunai ${formatRupiah(jumlah)}. Saldo sekarang: ${formatRupiah(saldo)}`;
      }
    }