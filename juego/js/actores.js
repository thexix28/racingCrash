// OBJETO CARRO

class Carro {
    constructor(x = 0, y = 0, imgSrc) {
      this.x = x
      this.y = y
      this.image = new Image()
      this.image.src = imgSrc
    }
  
    draw(ctx) {
      const { x, y } = this
      ctx.drawImage(this.image, x, y, Carro.width, Carro.height)
      this.drawn = true
    }
  }
  Carro.height = 120
  Carro.width = 60
  
  
  // OBJETO ENEMIGO1 
  class Enemigo1 extends Carro {
    constructor(juego, imgSrc) {
      const { canvas: { width: canvasWidth }} = juego
      const pistaWidth = obtenerPistaWidth ()
      const ladoPistaWidth  = (canvasWidth - pistaWidth) / 2
  
      const randomVar = Math.random()
  
      const x = (randomVar * (pistaWidth - Enemigo1.width)) + ladoPistaWidth 
      const y = -Enemigo1.height
  
      super(x, y, imgSrc)
  
      const [velocidadMinima, velocidadMaxima] =  [10, 100]
  
      this.velocidad = (randomVar * (velocidadMaxima - velocidadMinima)) + velocidadMinima
    
     
     
    }
  
    movimiento(juego) {
      const velocidad = obtenerVelocidad(juego)
      this.y = this.y + (velocidad - this.velocidad)
  
      const shift = this.velocidad * 0.05
  
    
    }
  
    validacion(juego) {
      this.numeroDeValidaciones++
      if (this.numeroDeValidaciones < 5) return true
      else this.numeroDeValidaciones = 0
  
      const { y } = this
      const { height: canvasHeight } = obtenerCanvasProps(juego)
  
      if (
        (y + Enemigo1.height < -canvasHeight) ||
        (y > canvasHeight)
      ) return false
  
      const {
        objetos: { enemigos1 = [] },
      } = juego
  
      return enemigos1.every((enemigo1) => {
        if (enemigo1 === this) return true
        const siCollisiona = comprobarCollision(this, enemigo1, Enemigo1, Enemigo1)
        if (siCollisiona) return false
        return true
      })
  
      return true
    }
  }
  Enemigo1.height = 120
  Enemigo1.width = 60

  //OBJETO ENEMIGO2
  class Enemigo2 extends Carro {
    constructor(juego, imgSrc) {
      const { canvas: { width: canvasWidth }} = juego
      const pistaWidth = obtenerPistaWidth ()
      const ladoPistaWidth  = (canvasWidth - pistaWidth) / 2
  
      const randomVar = Math.random()
  
      const x = (randomVar * (pistaWidth - Enemigo2.width)) + ladoPistaWidth 
      const y = -Enemigo2.height
  
      super(x, y, imgSrc)
  
      const [velocidadMinima, velocidadMaxima] =  [10, 100]
  
      this.velocidad = (randomVar * (velocidadMaxima - velocidadMinima)) + velocidadMinima
      this.direction = randomVar < 1
        ? 'left'
        : randomVar > 1
          ? 'right'
          : null
      this.numeroDeValidaciones = 0
      this.direccionRotacion = null
    }
  
    movimiento(juego) {
      const velocidad = obtenerVelocidad(juego)
      this.y = this.y + (velocidad - this.velocidad)
  
      const shift = this.velocidad * 0.05
  
      const pistaWidth = obtenerPistaWidth ()
      const ladoPistaWidth  = obtenerPartePistaWidth(juego)
  
      if (this.direction === 'left') {
        this.x -= shift
        if (this.x < ladoPistaWidth ) {
          this.direction = 'right'
        }
      } else if (this.direction === 'right') {
        this.x += shift
        if (this.x > ladoPistaWidth  + pistaWidth - Enemigo2.width) {
          this.direction = 'left'
        }
      }
    }
  
    validacion(juego) {
      this.numeroDeValidaciones++
      if (this.numeroDeValidaciones < 5) return true
      else this.numeroDeValidaciones = 0
  
      const { y } = this
      const { height: canvasHeight } = obtenerCanvasProps(juego)
  
      if (
        (y + Enemigo2.height < -canvasHeight) ||
        (y > canvasHeight)
      ) return false
  
      const {
        objetos: { enemigos2 = [] },
      } = juego
  
      return enemigos2.every((enemigo2) => {
        if (enemigo2 === this) return true
        const siCollisiona = comprobarCollision(this, enemigo2, Enemigo2, Enemigo2)
        if (siCollisiona) return false
        return true
      })
  
      return true
    }
  }
  Enemigo2.height = 120
  Enemigo2.width = 60
  
  // OBJETO JUGADOR

  const jugadorImg = document.getElementById('img-jugador')
  class Jugador extends Carro {
    constructor(x = 300, y = 400) {
      super(x, y)
      this.direccionRotacion = null
    }
  
    draw(ctx) {
      const { x, y, direccionRotacion } = this
      const {
        width: pWidth,
        height: pHeight,
        rotacionDeg,
      } = Jugador
  
      if (direccionRotacion) {
        ctx.save()
        const deg = direccionRotacion === 'right' ? rotacionDeg : -rotacionDeg
  
        var rad = deg * Math.PI / 180
  
        ctx.translate(x + pWidth / 2, y + pHeight / 5)
  
        ctx.rotate(rad)
        ctx.drawImage(Jugador.image, pWidth / 2 * (-1), pHeight / 5 * (-1), pWidth, pHeight)
  
        ctx.restore()
      } else {
        ctx.drawImage(Jugador.image, x, y, Jugador.width, Jugador.height)
      }
    }
  
    movimiento(juego) {
      const velocidad = obtenerVelocidad(juego)
      const doblar = obtenerActivoGiro(juego)
  
      const pistaWidth = obtenerPistaWidth ()
      const ladoPistaWidth  = obtenerPartePistaWidth(juego)
  
      if (doblar === 'left' && this.x > ladoPistaWidth ) {
        this.x -= 0.4 * velocidad
      } else if (doblar === 'right' && this.x < ladoPistaWidth  + pistaWidth - Jugador.width) {
        this.x += 0.4 * velocidad
      }
    }
  
    eventoMovimientoCarro(e, juego) {
      switch(e.key) {
        case 'ArrowLeft': {
          activarGirar(juego, 'left')
          this.direccionRotacion = 'left'
          break
        }
        case 'ArrowRight': {
          activarGirar(juego, 'right')
          this.direccionRotacion = 'right'
          break
        }
        case 'ArrowDown': {
          activatePedal(juego, 'frenar')
          break
        }
        case 'ArrowUp': {
          activatePedal(juego, 'acelerar')
          break
        }
      }
    }
  
    eventoPararTecla(e, juego) {
      switch(e.key) {
        case 'ArrowLeft': {
          this.dejarDeGirar()
          restablecerGirar(juego, 'left')
          break
        }
        case 'ArrowRight': {
          this.dejarDeGirar()
          restablecerGirar(juego, 'right')
          break
        }
        case 'ArrowDown': {
          resetPedal(juego, 'frenar')
          break
        }
        case 'ArrowUp': {
          resetPedal(juego, 'acelerar')
          break
        }
      }
    }
  
    dejarDeGirar() {
      this.direccionRotacion = null
    }
  
  }
  
  Jugador.height = 120
  Jugador.width = 60
  Jugador.rotacionDeg = 10
  Jugador.image = jugadorImg
  
  
//OBJETO CARRO GUIA
class CarroGuia extends Carro {
  constructor(x = 0, y = 0) {
    super(x, y);
    this.tiempoInicio = 0;
    this.tiempoTotal = 10000; 
  }

  iniciarMovimiento() {
    this.tiempoInicio = new Date().getTime(); 
    this.intervaloMovimiento = setInterval(() => {
      this.mover();
    }, 24); 
  }
  mover() {
    const tiempoActual = new Date().getTime();
    const tiempoTranscurrido = tiempoActual - this.tiempoInicio;
  
    if (tiempoTranscurrido <= this.tiempoTotal) {
      
      const velocidad = (canvas.height - CarroGuia.height) / (this.tiempoTotal * 1.5);
      const intervalo = 1000 / 24; 
      this.y -= velocidad * (intervalo / 10000);
    } else {
      clearInterval(this.intervaloMovimiento);
      
    }
  }
  draw(ctx2) {
    this.iniciarMovimiento();

    const { x, y } = this;
    ctx2.drawImage(CarroGuia.image, x, y, CarroGuia.width, CarroGuia.height);
  }
}
CarroGuia.height = 50
CarroGuia.width = 40
CarroGuia.image = jugadorImg



// OBJETO EXPLOSION

  const explosion = document.getElementById('img-explosion')
  const FRAME_TAMANO = 128
  
  class Explosion {
    constructor(x = 0, y = 0) {
      this.x = x
      this.y = y
  
      this.image = new Image()
      this.image.src = explosion.src
  
      this.marcoActual = 0
    }
  
    movimiento(juego) {
      const velocidad = obtenerVelocidad(juego)
      const { y } = this
      this.y += velocidad
    }
  
    draw(ctx) {
      if (this.marcoActual > 15) return
  
      const { x, y } = this
      const dx = (this.marcoActual % 4) * FRAME_TAMANO
      const dy = Math.floor(this.marcoActual / 4) * FRAME_TAMANO
  
      ctx.drawImage(
        this.image,
        dx, dy,
        Explosion.width, Explosion.height,
        x, y,
        FRAME_TAMANO, FRAME_TAMANO
      )
  
      this.marcoActual++
    }
  
    validacion(juego) {
      const { y } = this
      const { height: canvasHeight } = obtenerCanvasProps(juego)
      if ((y < -Explosion.height) || (y > canvasHeight)) return false
      if (this.marcoActual > 15) return false
      return true
    }
  }
  Explosion.height = FRAME_TAMANO
  Explosion.width = FRAME_TAMANO

  //CHARCO

  const charcoImg = document.getElementById("img-charco");

class Charco {
  constructor(juego) {
    const { canvas: { width: canvasWidth }} = juego;
    const pistaWidth = obtenerPistaWidth();
    const ladoPistaWidth = (canvasWidth - pistaWidth) / 2;

    const randomVar = Math.random();

    const x = (randomVar * (pistaWidth - Charco.width)) + ladoPistaWidth;
    const y = -Charco.height;

    this.x = x;
    this.y = y;
    this.image = charcoImg; 
  }

  draw(ctx) {
    const { x, y } = this;
    ctx.drawImage(this.image, x, y, Charco.width, Charco.height);
  }

 movimiento(juego) {
  const velocidad = obtenerVelocidad(juego);
  const { y } = this;
  this.y += velocidad;
  
  const { height: canvasHeight } = obtenerCanvasProps(juego);
  if (this.y > canvasHeight) {
    const index = juego.objetos.charcos.indexOf(this);
    if (index !== -1) {
      juego.objetos.charcos.splice(index, 1);
    }
  }
}

  validacion(juego) {
    const { y } = this
    const { height: canvasHeight } = obtenerCanvasProps(juego)
    if ((y < -Explosion.height) || (y > canvasHeight)) return false
    return true
  }
  
}

Charco.height = 60;  
Charco.width = 60;   
