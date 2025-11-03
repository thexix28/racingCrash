
/*PISTA PRINCIPAL*/ 
const pistaWidth = 400
const pistaImg = document.getElementById('img-pista')
class PartePista {
  constructor(juego, x, y) {
    const {
      canvas: {
        width: canvasWidth,
        height: canvasHeight,
      },
    } = juego

    const pistaX = (x !== undefined) ? x : (canvasWidth - pistaWidth) / 2
    const pistaY = (y !== undefined) ? y : 0

    this.x = pistaX
    this.y = pistaY
    this.pistaHeight = canvasHeight
  }

  draw(ctx) {
    ctx.drawImage(
      pistaImg,
      0, 0,
      400, 400,
      this.x, this.y,
      pistaWidth, this.pistaHeight
    )
  }

  movimiento(juego) {
    const velocidad = obtenerVelocidad(juego)
    this.y += velocidad

    if (this.y >= this.pistaHeight) {
      const otraParte = obtenerParte(juego, this)
      this.y = otraParte.y - this.pistaHeight + velocidad
    }
  }
}

const obtenerParte = (juego, algunaParte) => {
  const { pista } = juego
  return pista.find((part) => part !== algunaParte)
}

const dibujarPista = (juego) => {
  const {
    ctx,
    canvas: {
      height: canvasHeight,
    },
    pista,
  } = juego
  if (!pista.length) {
    const partePista1 = new PartePista(juego)
    const partePista2 = new PartePista(juego, undefined, canvasHeight)

    pista.push(partePista1, partePista2)
  }

  const ladoPistaWidth = obtenerPartePistaWidth(juego)
  const pistaWidth = obtenerPistaWidth()

 
  ctx.fillRect(
    ladoPistaWidth, 0,
    pistaWidth, 100
  )

  pista.forEach((part) => {
    part.draw(ctx)
  })

  controlArboles(juego)
}


const obtenerPistaWidth = () => {
  return pistaWidth
}

const movimientoPista = (juego) => {
  if (!juego.pista) return
  const {
    pista = [],
    objetos: { arboles = [] },
  } = juego

  pista.forEach((part) => {
    part.movimiento(juego)
  })

  arboles.forEach((arbol) => {
    arbol.movimiento(juego)
  })
}

/*ARBOLES*/
const arbolImg = document.getElementById('img-arbol')
class Arbol {
  constructor(juego) {
    const { canvas: { width: canvasWidth }} = juego
    const pistaWidth = obtenerPistaWidth()

    const ladoPistaWidth = (canvasWidth - pistaWidth) / 2
    const lado = Math.random() > 0.5 ? 'right' : 'left'

    const x = Math.random() * (ladoPistaWidth - Arbol.width)
    this.x = lado === 'left' ? x : pistaWidth + ladoPistaWidth + x
    this.y = -Arbol.height

    this.image = arbolImg
  }

  movimiento(juego) {
    const velocidad = obtenerVelocidad(juego)
    const { y } = this
    const { height: canvasHeight } = obtenerCanvasProps(juego)
    this.y += velocidad
    if (this.y > canvasHeight) {
      this.y = this.y - canvasHeight - Arbol.height
    }
  }

  draw(ctx) {
    const { x, y } = this
    ctx.drawImage(this.image, x, y, Arbol.width, Arbol.height)
  }
}
Arbol.width = 50
Arbol.height = 100


//PISTA GUIA


const pistaGuiaWidth = 200
const pistaGuiaImg = document.getElementById('img-pista-guia')
class PartePistaGuia {
    constructor(juego, x, y) {
     
      const pistaGuiaX = (x !== undefined) ? x : (canvasWidth - pistaGuiaWidth) / 2
      const pistaGuiaY = (y !== undefined) ? y : 0
  
      this.x = pistaGuiaX
      this.y = pistaGuiaY
      this.pistaGuiaHeight = canvasHeight
    }   
    draw(ctx2) {
      ctx2.drawImage(
        pistaGuiaImg,
        0, 0,
        200, 200,
        this.x, this.y,
        pistaGuiaWidth, this.pistaGuiaHeight
      )
    } 
  
   
  }
  
  const obtenerParteGuia = (juego, algunaParteGuia) => {
    const { pistaGuia } = juego
    return pistaGuia.find((part) => part !== algunaParteGuia)
  }
  
  const dibujarPistaGuia = (juego) => {
    const {
      ctx2,
      
      pistaGuia,
    } = juego
    if (!pistaGuia.length) {
      const partePistaGuia1 = new PartePistaGuia(juego)
      const partePistaGuia2 = new PartePistaGuia(juego, undefined, canvasHeight)
  
      pistaGuia.push(partePistaGuia1, partePistaGuia2)
    }
  
    const ladoPistaGuiaWidth = obtenerPartePistaGuiaWidth(juego)
    const pistaGuiaWidth = obtenerPistaGuiaWidth()
  
   
    ctx2.fillRect(
      ladoPistaGuiaWidth, 0,
      pistaGuiaWidth, 100
    )
  
    pistaGuia.forEach((part) => {
      part.draw(ctx2)
    })
  
   
  }

  
  const obtenerPistaGuiaWidth = () => {
    return pistaGuiaWidth
  }
  

  //BANDERAS PISTA GUIA

  /*BANDERA INICIO */

  class Banderas {
    constructor(x = 0, y = 0, imgSrc) {
      this.x = x
      this.y = y
      this.image = new Image()
      this.image.src = imgSrc
    }
  
    draw(ctx) {
      const { x, y } = this
      ctx.drawImage(this.image, x, y, Banderas.width, Banderas.height)
      this.drawn = true
    }
  }

  Banderas.height = 60
  Banderas.width = 50

  const banderaInicioImg = document.getElementById('img-bandera-inicio')
  class BanderaInicio extends Banderas{
    constructor(x = 50, y = 60) {
      super(x, y)
  }

  draw(ctx2) {
    const { x, y } = this
  ctx2.drawImage(BanderaInicio.image, x, y, BanderaInicio.width, BanderaInicio.height)
      }
    
  
  }
  
  BanderaInicio.height = 30
  BanderaInicio.width = 50
  BanderaInicio.image = banderaInicioImg

  /* BANDERA INICIO MEDIO */

  const banderaInicioMedioImg = document.getElementById('img-bandera-inicio-medio')
  class BanderaInicioMedio extends Banderas{
    constructor(x = 50, y = 60) {
      super(x, y)
  }

  draw(ctx2) {
    const { x, y } = this
  
  ctx2.drawImage(BanderaInicioMedio.image, x, y, BanderaInicioMedio.width, BanderaInicioMedio.height)
      }
    
  
  }
  
  BanderaInicioMedio.height = 40
  BanderaInicioMedio.width = 30
  BanderaInicioMedio.image = banderaInicioMedioImg

 /* BANDERA Fin MEDIO */
  const banderaFinMedioImg = document.getElementById('img-bandera-fin-medio')
  class BanderaFinMedio extends Banderas{
    constructor(x = 50, y = 60) {
      super(x, y)
  }

  draw(ctx2) {
    const { x, y } = this
  
  ctx2.drawImage(BanderaFinMedio.image, x, y, BanderaFinMedio.width, BanderaFinMedio.height)
      }
    
  
  }
  
  BanderaFinMedio.height = 40
  BanderaFinMedio.width = 30
  BanderaFinMedio.image = banderaFinMedioImg
  /* BANDERA FIN */

  const banderaFinImg = document.getElementById('img-bandera-fin')
  class BanderaFin extends Banderas{
    constructor(x = 50, y = 60) {
      super(x, y)
  }

  draw(ctx2) {
    const { x, y } = this
  
  ctx2.drawImage(BanderaFin.image, x, y, BanderaFin.width, BanderaFin.height)
      }
    
  
  }
  
  BanderaFin.height = 30
  BanderaFin.width = 50
  BanderaFin.image = banderaFinImg