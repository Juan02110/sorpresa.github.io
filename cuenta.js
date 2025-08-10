// Función que inicia la cuenta regresiva
    function empezar() {
      document.getElementById('pantalla-inicial').style.display = 'none';
      document.getElementById('cuenta').style.display = 'block';
      let contador = 3;
      const intervalo = setInterval(() => {
        contador--;
        document.getElementById('cuenta').textContent = contador;
        if (contador === 0) {
          clearInterval(intervalo);
          document.getElementById('cuenta').style.display = 'none';
          
          document.getElementById('pantalla-final').style.display = 'block';
          lanzarConfeti(); // función para confeti
        }
      }, 1000);
    }

function lanzarConfeti() {
      confetti({
        particleCount: 200,
        spread: 160,
        origin: { y: 0.6 }
      });
    }
    
    document.getElementById("si").addEventListener("click", function() {
    window.Location.href="C:\Users\riiva\OneDrive\Documents\Tutorial\antes del cumple\flower_w_heart.html" 
  });