//variables globales

let puntuacion = 0;

// comprobar colision
const comprobarCollision = (
    obj1,
    obj2,
    obj1Props,
    obj2Props,
    obj1Borde = 10,
    obj2Borde = 10,
  
  ) => {
    if (
      (
        (
          (obj1.x + obj1Borde <= obj2.x + obj2Props.width - obj2Borde) &&
          (obj1.x + obj1Borde >= obj2.x + obj2Borde)
        ) ||
        (
          (obj1.x + obj1Props.width - obj1Borde >= obj2.x + obj2Borde) &&
          (obj1.x + obj1Props.width - obj1Borde <= obj2.x + obj2Props.width - obj2Borde)
        )
      ) &&
      (
        (obj1.y <= obj2.y + obj2Props.height) && (obj1.y > obj2.y) ||
        (obj1.y <= obj2.y) && (obj1.y + obj1Props.height > obj2.y)
      )
    ) {
      return true
    }
    return false
  }

 // partes de pista
  const obtenerPartePistaWidth = (juego) => {
    const { canvas: { width: canvasWidth }} = juego
    const roadWidth = obtenerPistaWidth()
  
    const pistaparteWidth = (canvasWidth - roadWidth) / 2
    return pistaparteWidth
  }
  const obtenerPartePistaGuiaWidth = (juego) => {
    const { canvasGuia: { width: canvasWidth }} = juego
    const roadWidth = obtenerPistaGuiaWidth()
  
    const pistaGuiaparteWidth = (canvasWidth - roadWidth) / 2
    return pistaGuiaparteWidth
  }
  
  const obtenerCanvasProps = (juego) => {
    const { canvas } = juego
    return canvas
  }
  
  // objetos generacion
  const enemigoImg1 = document.getElementById('img-enemigo1').src;
const enemigoImg2 = document.getElementById('img-enemigo2').src;

const { numeroDeEnemigosMaximo, probabilidadDeCreacionEnemigo1, probabilidadDeCreacionEnemigo2 } = configuracion;

//enemigos 1 
const controlEnemigos1 = (juego, CarroGuia, BanderaInicioMedio) => {
  const {
    ctx,
    objetos: {enemigos1, explosiones,}, } = juego;

  const posicionCarroGuiaY = CarroGuia.y;
  const posicionBanderaInicioMedioY = BanderaInicioMedio.y;

  if (posicionCarroGuiaY >= posicionBanderaInicioMedioY) {
    if (enemigos1.length < numeroDeEnemigosMaximo) {
      const deberiaGenerarNuevo = Math.random() < probabilidadDeCreacionEnemigo1;
      if (deberiaGenerarNuevo) {
        const enemigo1 = new Enemigo1(juego, enemigoImg1);
        enemigos1.push(enemigo1);
      }
    }

    enemigos1.forEach((enemigo1, idx) => {
      enemigo1.movimiento(juego);
      const estaVivo = enemigo1.validacion(juego);
      if (estaVivo) {
        enemigo1.draw(ctx);
      } else {
        const removedEnemy = enemigos1.splice(idx, 1)[0];
        if (!removedEnemy.drawn) return;
        const explosion = new Explosion(removedEnemy.x, removedEnemy.y);
        const isExplosionAlive = explosion.validacion(juego);
        if (isExplosionAlive) {
          explosiones.push(explosion);
        }
      }
    });
  }
};


//enemigos 2


const controlEnemigos2 = (juego, CarroGuia, BanderaInicioMedio) => {
  
  const {
    ctx,
    objetos: { enemigos2, explosiones },
  } = juego;

  const posicionCarroGuiaY = CarroGuia.y;
  const posicionBanderaInicioMedioY = BanderaInicioMedio.y;

  if (posicionCarroGuiaY <= posicionBanderaInicioMedioY) {
    if (enemigos2.length < numeroDeEnemigosMaximo) {
      const deberiaGenerarNuevo = Math.random() < probabilidadDeCreacionEnemigo2;
      if (deberiaGenerarNuevo) {
        const enemigo2 = new Enemigo2(juego, enemigoImg2);
        enemigos2.push(enemigo2);
      }
    }


    enemigos2.forEach((enemigo2, idx) => {
      enemigo2.movimiento(juego);
      const estaVivo = enemigo2.validacion(juego);
      if (estaVivo) {
        enemigo2.draw(ctx);
      } else {
        const removedEnemy = enemigos2.splice(idx, 1)[0];
        if (!removedEnemy.drawn) return;
        const explosion = new Explosion(removedEnemy.x, removedEnemy.y);
        const isExplosionAlive = explosion.validacion(juego);
        if (isExplosionAlive) {
          explosiones.push(explosion);
        }
      }
    });
  }
};

//charco 

const { numeroDeCharcoMaximo, probabilidadDeCreacionCharco } = configuracion;
const controlCharcos = (juego, CarroGuia, BanderaFinMedio) => {
  const { ctx, objetos: {charcos}, } = juego;

  const posicionCarroGuiaY = CarroGuia.y;
  const posicionBanderaFinMedioY = BanderaFinMedio.y;
  if (posicionCarroGuiaY <= posicionBanderaFinMedioY) {
    if (charcos.length < numeroDeCharcoMaximo) {
      const deberiaGenerarNuevo = Math.random() < probabilidadDeCreacionCharco;
      if (deberiaGenerarNuevo) {
        const charco = new Charco(juego);
        charcos.push(charco);
      }
    }

    charcos.forEach((charco, idx) => {
      charco.movimiento(juego);
      const existe = charco.validacion(juego);
      if (existe) {
        charco.draw(ctx);
      } else {
        charcos.splice(idx, 1);
      }
    });
  
  }
};

  // arboles
  const { maximoArboles, probabilidadDeCreacionArboles } = configuracion
  const controlArboles = (juego) => {
    const { objetos: { arboles }, ctx } = juego
    if (arboles.length < maximoArboles) {
      const deberiaGenerarNuevo = Math.random() < probabilidadDeCreacionArboles
      if (deberiaGenerarNuevo) {
        const arbol = new Arbol(juego)
        arboles.push(arbol)
      }
    }
  
    arboles.forEach((arbol, idx) => {
      arbol.draw(ctx)
    })
  }
  
  // explosiones
  const controlExplosion = (juego) => {
    const { objetos: { explosiones }, ctx } = juego
  
    explosiones.forEach((explosion, idx) => {
      explosion.movimiento(juego)
      const estaVivo = explosion.validacion(juego)
      if (estaVivo) {
        explosion.draw(ctx)
      } else {
        explosiones.splice(idx, 1)
      }
    })
  }
  
  
  // control de velocidad

  

  const aceleracion = 10
  
  const VELOCIDAD_MAXIMA = 100
  const VELOCIDAD_MINIMA = 10
  
  const colocarVelocidad = (juego, velocidadNueva) => {
    if (!juego || !juego.controles) return
    juego.controles.velocidad = velocidadNueva
  }
  
  const obtenerVelocidad = (juego) => {
    if (!juego || !juego.controles) return
    const { controles : { velocidad }} = juego
    return velocidad
  }
  
  const removerIntervaloVelocidad = (juego) => {
    juego.controles.removerIntervalo = true
  }
  
  const actualizarVelocidad = (juego, velocidadNueva) => {
    const pedalActivoInicial = obtenerTipoControlActivo(juego, 'pedales')
    const { controles: { pedalPrevio, removerIntervalo } } = juego
    if ((pedalActivoInicial === pedalPrevio) && !removerIntervalo) return
  
    const velocidadActual = obtenerVelocidad(juego)
    let tiempoDesde = 0
    const periodoIntervalo = 50
  
    const intervalo = setInterval(() => {
      const pedalActivo = obtenerTipoControlActivo(juego, 'pedales')
  
      let velocidadNueva
      if (pedalActivoInicial === 'acelerar') {
        velocidadNueva = velocidadActual + tiempoDesde * aceleracion
      } else if (pedalActivoInicial === 'freno') {
        velocidadNueva = velocidadActual - tiempoDesde * (aceleracion * 5)
      } else {
        velocidadNueva = velocidadActual - tiempoDesde * (aceleracion / 2)
      }
  
      colocarVelocidad(juego, velocidadNueva)
  
      tiempoDesde += (periodoIntervalo / 1000)
  
      if (pedalActivo !== pedalActivoInicial || juego.controles.removerIntervalo) {
        limpiadoIntervaloPerzonalizado(juego, intervalo)
      }
  
      if (pedalActivoInicial === 'acelerar') {
        if (velocidadNueva >= VELOCIDAD_MAXIMA) {
          colocarVelocidad(juego, VELOCIDAD_MAXIMA)
          limpiadoIntervaloPerzonalizado(juego, intervalo)
        }
      } else {
        if (velocidadNueva <= VELOCIDAD_MINIMA) {
          colocarVelocidad(juego, VELOCIDAD_MINIMA)
          limpiadoIntervaloPerzonalizado(juego, intervalo)
        }
      }
    }, periodoIntervalo)
    juego.controles.pedalPrevio = pedalActivoInicial
  }
  
  const limpiadoIntervaloPerzonalizado = (juego, intervalo) => {
    clearInterval(intervalo)
    juego.controles.removerIntervalo = false
  }
  
  const activatePedal = (juego, tipoPedal) => {
    if (!juego || !juego.controles) return
    const estadoPedal = obtenerEstadoPedal(juego, tipoPedal)
    if (estadoPedal) return
 
    Object.keys(juego.controles.pedales)
      .forEach((key) => resetPedal(juego, key))
    juego.controles.pedales[tipoPedal] = true
  }
  
  const activarGirar = (juego, tipoGiro) => {
    if (!juego || !juego.controles) return
    const estadoGiro = obtenerGiroEstado(juego, tipoGiro)
    if (estadoGiro) return
   
    Object.keys(juego.controles.giro)
      .forEach((key) => restablecerGirar(juego, key))
    juego.controles.giro[tipoGiro] = true
  }
  
  
  const resetTipoControl = (juego, tipoControl, key) => {
    if (
      !juego ||
      !juego.controles ||
      !juego.controles[tipoControl]
    ) return
    juego.controles[tipoControl][key] = false
  }
  
  const resetPedal = (juego, key) => {
    resetTipoControl(juego, 'pedales', key)
  }
  
  const restablecerGirar = (juego, key) => {
    resetTipoControl(juego, 'giro', key)
  }
  
  
  const obtenerTipoControlActivo = (juego, tipoControl) => {
    const activo = Object.keys(juego.controles[tipoControl])
      .find((key) => {
        return juego.controles[tipoControl][key]
      })
    return activo
  }
  
  const obtenerActivoGiro = (juego) => obtenerTipoControlActivo(juego, 'giro')
  
  const obtenerEstadoPedal = (juego, tipoPedal) => {
    return juego.controles.pedales[tipoPedal]
  }
  
  const obtenerGiroEstado = (juego, tipoGiro) => {
    return juego.controles.giro[tipoGiro]
  }
  
  //puntos
  const actualizarPuntuacion = (juego) => {
    const velocidadActual = obtenerVelocidad(juego);
    const puntuacionIncremento = Math.floor(velocidadActual / 10);  
    
    puntuacion += puntuacionIncremento;
    const puntuacionElemento = document.getElementById('pts');
    puntuacionElemento.textContent = `pts: ${puntuacion}`;
    
  }
  // combustible 
  
  
  
  let tiempoInicioJuego = null;
let tiempoCombustible = 0;
const duracionJuego = 100 * 1500; 

function obtenerCombustible(carroGuia) {
  if (carroGuia.y >= 1) {
    if (tiempoInicioJuego === null) {
      tiempoInicioJuego = new Date().getTime();
    }

    const ahora = new Date().getTime();
    const tiempoTranscurrido = ahora - tiempoInicioJuego;
    const tiempoRestante = Math.max(0, duracionJuego - tiempoTranscurrido);
    
    tiempoCombustible = Math.floor(tiempoRestante / 1000);

    const contador = document.getElementById('combustible');
    contador.textContent = tiempoCombustible;

    if (tiempoRestante <= 0) {
      contador.textContent = '0';
      mostrarMensajeFinal()
    } 
  }
}
  
  // salida velocidad
  const velocidadEl = document.getElementById('velocidad')
  const salidaInformacionActual = (juego) => {
    const velocidad = obtenerVelocidad(juego)
    velocidadEl.innerHTML = Number(velocidad).toFixed(1)
  }
// MENSAJE FINAL

const mensajeFinal = document.getElementById('mensaje-final');
const puntuacionFinal = document.getElementById('puntuacion-final');

  const mostrarMensajeFinal = () => {

   

    const puntuacionActual = puntuacion; 
    puntuacionFinal.textContent = puntuacionActual;
  
    mensajeFinal.style.display = 'block';
  
    
    juegoEnCurso = false;
  
   
  };
  