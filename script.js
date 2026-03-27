//komentarze są moje jbc

document.addEventListener("DOMContentLoaded", function () {
  let score = 0;
  let clickPower = 1;
  let upgrade1Cost = 25;
  let upgrade2Cost = 100;

  const messages = [
    "Klikaj",
    "Adrian jest zadowolony",
    "Adrian jest dumny z ciebie",
  ];

  // szponoty
  
  const countEl = document.querySelector("#count");
  const perClickEl = document.querySelector("#perClick");
  const messageEl = document.querySelector("#message");
  const mainBtn = document.querySelector("#mainBtn");
  const upg1 = document.querySelector("#upg1");
  const resetBtn = document.querySelector("#resetBtn");

// działanie klikania na punkty i upgrade base to 1 punkt za kliknięcie upgrade x2 koszt 25 punktów
  function updateUI() {
    countEl.textContent = score;
    perClickEl.textContent = "+" + clickPower;

    if (score >= upgrade1Cost) {
      upg1.disabled = false;
      upg1.classList.add("active");
    } else {
      upg1.disabled = true;
      upg1.classList.remove("active");
    }

    upg1.textContent = "Upgrade (" + upgrade1Cost + " pkt)";
    
    if (score >= 100) {
    console.log("osiągnięto 100pkt"); // log w konsoli bo alert sie pieprzy jak jest za duzo punktow
    }

    // easter egg
  if (score >= 1000 && !redirected) {
    redirected = true;
    window.location.href = "walter.html";
    }
  }

  function getMessage() {
    if (score < 2) return messages[0];
    if (score < 50) return messages[1];
    if (score < 100) return messages[2];
    return messages[3];
  }

  // klikanie
  mainBtn.addEventListener("click", function (e) {
    score = score + clickPower;

    // event target
    e.target.style.transform = "scale(1.1)";

    setTimeout(function () {
      e.target.style.transform = "scale(1)";
    }, 100);

    messageEl.textContent = getMessage();

    updateUI();
  });

  // upgrade
  upg1.addEventListener("click", function () {
    if (score >= upgrade1Cost) {
      score = score - upgrade1Cost;
      clickPower = clickPower * 2;

      alert("Klik jest teraz silniejszy!");
      updateUI();
    }
  });

  upg2.addEventListener("click", function () {
    if (score >= upgrade2Cost) {
      score = score - upgrade2Cost;
      clickPower = clickPower * 4;

      alert("Klik jest teraz silniejszy!");
      updateUI();
    }
  });
    // system achievementów
    function checkAchievements() {
      if (score = 100) {
        console.log("osiągnięto 100pkt"); // log w konsoli bo alert sie pieprzy
        alert("Osiągnięto 100 punktów!");
    if (score = 1) {
        console.log("osiągnięto 1pkt");
      }
    }
    if (score = 1000) {
      console.log("osiągnięto 1000pkt");
      alert("Osiągnięto 1000 punktów!");
    }
    }

  // reset 
  resetBtn.addEventListener("click", function (e) {
    e.preventDefault();

    console.log("Gra zresetowana:", new Date().toLocaleTimeString() + " z ilością punktów: " + score); 
    // koniec gry 1mln pkt
    if (score >= 1000000) {
      console.log("Wygrałeś!", new Date().toLocaleTimeString());
      alert("Gratulacje! Wygrałeś grę z wynikiem " + score + " punktów!");
     
      window.location.href = "koniec.html";

    }

    score = 0;
    clickPower = 1;

    alert("Gra została zresetowana");
    updateUI();
  });

  // klawisze spacja i enter działają jak kliknięcie
  document.addEventListener("keydown", function (e) {
    if (e.key === " " || e.key === "Enter") {
      mainBtn.click();
    }
  });


  // auto wbijanie punktów
  setInterval(function () {
    score = score + 1;
    updateUI();
  }, 3000); // co 3s dodaje punkty w zależnoścu od upgrade'ów - base to 1 pkt co 3s

  function showMessage(text) {
    messageEl.textContent = text;

    setTimeout(function () {
      messageEl.textContent = "";
    }, 2000);
  }

  // czas startu w konsoli sie printuje
  const now = new Date();
  console.log("Gra uruchomiona:", now.toLocaleTimeString());
  console.log("Gra stworzona przez Jakuba Wilka");
});

