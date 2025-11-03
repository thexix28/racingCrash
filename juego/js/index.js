//VARIABLES GENERALES
let juegoEnCurso = true;
let tiempoAnteriorJRCP = 0
let tiempo = 0

let carroGuia
let juego
let banderaInicioMedio
/* CANVAS WIDTH */  
  
  const canvasWidth = Math.min(
    window.innerWidth,
    configuracion.maxCanvasWidth,
  )
  const canvasHeight = 615

//RENDERIZADO JUEGO
  
  

  const render = (juego, tiempo) => {
    if (!juegoEnCurso) {
  
      return;
    }
    const {
      ctx,
      ctx2,
      jugador,
      carroGuia,
      banderaInicio,
      banderaInicioMedio,
      banderaFinMedio,
    banderaFin ,
    } = juego

    const velocidad = obtenerVelocidad(juego)
    const { fps } = configuracion

    
    
    actualizarPuntuacion(juego);
    
   
    
    if (tiempo - tiempoAnteriorJRCP > 1000 / fps) {
      limpiarCanvas(ctx)
      limpiarCanvas(ctx2)
      movimientoPista(juego)
      dibujarPista(juego)
      dibujarPistaGuia(juego)
      
      actualizarVelocidad(juego, velocidad)
      salidaInformacionActual(juego)
      
      actualizarVelocidad(juego, velocidad);
      actualizarPuntuacion(juego);

      controlCharcos(juego, carroGuia, banderaFinMedio)
      jugador.movimiento(juego)
      jugador.draw(ctx)
      
      
      banderaFin.draw(ctx2)
      banderaInicio.draw(ctx2)
      banderaInicioMedio.draw(ctx2)
      banderaFinMedio.draw(ctx2)
      carroGuia.draw(ctx2)
      
      controlEnemigos1(juego, carroGuia, banderaInicioMedio)
      controlEnemigos2(juego, carroGuia, banderaInicioMedio);
      controlExplosion(juego)
      
      comprobarCollisionEnemigos(juego)
      comprobarCollisionEnemigos2(juego)
      comprobarCollisionCharcos(juego)
      
     
      tiempoAnteriorJRCP = tiempo

      if (carroGuia && typeof carroGuia.y !== 'undefined') {
        obtenerCombustible(carroGuia);
      }
      
      
    }
    
    
    if (carroGuia.y <= banderaFin.y){
      mostrarMensajeFinal(juego, carroGuia, banderaFin)
    }
    
    requestAnimationFrame((tiempo) => render(juego, tiempo))
    
  }
  
  const comprobarCollisionEnemigos = (juego) => {
    const {
      jugador,
      objetos: { enemigos1 = []},
    } = juego
    
    enemigos1.forEach((enemigo1) => {
      const siCollisiona = comprobarCollision(jugador, enemigo1, Jugador, Enemigo1)
      if (siCollisiona) choqueCarros(juego)
    })
}

/* COMPROBADOR COLISIONES */

const comprobarCollisionEnemigos2 = (juego) => {
  const {
    jugador,
    objetos: { enemigos2 = []},
  } = juego
  
  enemigos2.forEach((enemigo2) => {
    const siCollisiona = comprobarCollision(jugador, enemigo2, Jugador, Enemigo2)
    if (siCollisiona) choqueCarros(juego)
  })
}

const comprobarCollisionCharcos = (juego) => {
  const {
    jugador,
    objetos: { charcos = []},
  } = juego
  
  charcos.forEach((charco) => {
    const siCollisiona = comprobarCollision(jugador, charco, Jugador, Charco)
    if (siCollisiona) choqueCarros(juego)
  })
}


const choqueCarros = (juego) => {
  removerIntervaloVelocidad(juego)
  colocarVelocidad(juego, 10)
  
}

const limpiarCanvas = (ctx) => {
  ctx.clearRect(0, 0, canvasWidth, canvasHeight)
}


// AL CARGAR LA PAGINA
 


const btnJugar = document.getElementById('btn-jugar');
btnJugar.addEventListener("click", () => {
  iniciarJuego();
 
  

});

  
  function iniciarJuego(){
    tiempoAnteriorJRCP = 0;
    tiempo = 0;
    
    
    
    document.getElementById('mensaje-inicial').style.display = 'none'
    
    const canvas = document.getElementById('canvas');
    canvas.width = canvasWidth;
    canvas.height = canvasHeight;
    const ctx = canvas.getContext('2d');
    
    const canvasGuia = document.getElementById('canvas-guia');
    canvasGuia.width = canvasWidth;
    canvasGuia.height = canvasHeight;
    const ctx2 = canvasGuia.getContext('2d');
    const jugadorX = (canvasWidth - Jugador.width) / 2 - 10;
    const jugadorY = canvasHeight - Jugador.height - 50;
    
    const banderaInicioX = (canvasWidth - BanderaInicio.width) / 2 - 67;
    const banderaInicioY = canvasHeight - BanderaInicio.height - 20;
    
    
    const banderaInicio = new BanderaInicio(banderaInicioX, banderaInicioY);
    banderaInicio.draw(ctx2);
    
    
    const banderaInicioMedioX = (canvasWidth - BanderaInicioMedio.width) / 2 - 70;
    const banderaInicioMedioY = canvasHeight - BanderaInicioMedio.height - 200;
    
    
     banderaInicioMedio = new BanderaInicioMedio(banderaInicioMedioX, banderaInicioMedioY);
    banderaInicioMedio.draw(ctx2);


    const banderaFinMedioX = (canvasWidth - BanderaFinMedio.width) / 2 - 70;
    const banderaFinMedioY = canvasHeight - BanderaFinMedio.height - 400;
    
    
    const banderaFinMedio = new BanderaFinMedio(banderaFinMedioX, banderaFinMedioY);
    banderaFinMedio.draw(ctx2);
    
    const banderaFinX = (canvasWidth - BanderaFin.width) / 2 - 67;
    const banderaFinY = canvasHeight - BanderaFin.height - 580;
    
    
    const banderaFin = new BanderaFin(banderaFinX, banderaFinY);
    banderaFin.draw(ctx2);
    
    const carroGuiaX = (canvasWidth - CarroGuia.width) / 2 - 70;
    const carroGuiaY = canvasHeight - CarroGuia.height - 0;
     carroGuia = new CarroGuia(carroGuiaX, carroGuiaY);
    
    const jugador = new Jugador(jugadorX, jugadorY);
    
    
    carroGuia.tiempoInicio = new Date().getTime(); 
    carroGuia.draw(ctx2);
    
    
    
    /* CONSTANTE DE JUEGO */
    
     juego = {
      
      ctx,
      canvas: {
        width: canvasWidth,
        height: canvasHeight,
      },
      ctx2,
      canvasGuia:{
        width: canvasWidth,
      },
      
      controles: {
        pedales: {
          acelerar: false,
          freno: false,
        },
        pedalPrevio: 'acelerar',
        giro: {
          left: false,
          right: false,
        },
      },
      jugador,
      carroGuia,
      banderaInicio,
      banderaInicioMedio,
      banderaFinMedio,
      banderaFin,
      tiempo: tiempo,
      objetos: {
        enemigos1: [],
        enemigos2: [],
        arboles: [],
        charcos:[],
        explosiones: [],
      },
      pista: [],
      pistaGuia:[],
      
    }
    ;
    
    colocarVelocidad(juego, 20)
    
    
    addEventListener('keydown', (e) => jugador.eventoMovimientoCarro.bind(jugador)(e, juego))
    addEventListener('keyup', (e) => jugador.eventoPararTecla.bind(jugador)(e, juego))
    render(juego)
    juegoEnCurso = true;
    return juego
  }


  
  // MENSAJE FINAL
  const btnVolverJugar = document.getElementById("btn-volver-jugar")
  
  btnVolverJugar.addEventListener("click", ()=>{
    mensajeFinal.style.display = 'none';
    document.getElementById('mensaje-inicial').style.display = 'block'
    puntuacion = 0
    tiempoCombustible = 0
    tiempoInicioJuego = null
    juegoEnCurso = true


})

//CERRAR SESION 
const btnCerrarSesion = document.getElementById("btn-cerrarSesion")

btnCerrarSesion.addEventListener("click", ()=>{
  window.location.href = '/index-inicio-sesion.html'
})


//SERVICE WORKER

if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('js/sw.js')
    .then(reg => console.log('Registro de SW exitoso', reg))
    .catch(err => console.warn('Error al tratar de registrar el sw', err))
}
