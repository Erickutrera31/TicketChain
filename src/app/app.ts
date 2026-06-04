import { Component, inject, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Web3Service } from './services/web3';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, FormsModule],
  styleUrl: './app.css',
template: `
<div class="ticket-page">

  <div class="navbar">
    <div class="logo">🎟️ TicketChain</div>

    <div class="nav-buttons">
      <button class="nav-btn primary">Inicio</button>

      <button
        class="nav-btn"
        (click)="cargarBoletosDesdeBlockchain(); mostrarMisBoletos = true">
        🎟️ Mis boletos
      </button>

      <button
        class="nav-btn"
        (click)="mostrarValidarBoleto = true">
        🎫 Validar boleto
      </button>

      @if(!web3.account()){
        <button class="nav-btn" (click)="web3.connectWallet()">
          🔗 Conectar Wallet
        </button>
      }

      @if(web3.account()){
        <button class="nav-btn" (click)="mostrarMenuWallet = !mostrarMenuWallet">
          🟢 {{ web3.account()?.slice(0,6) }}...{{ web3.account()?.slice(-4) }}
        </button>
      }
    </div>
  </div>

  @if(web3.account() && mostrarMenuWallet){
    <div style="background:#111827; padding:15px; border-radius:18px; width:300px; position:fixed; top:90px; right:70px; z-index:999;">
      <p style="color:#9ae6b4; font-size:13px; word-break:break-all;">
        {{ web3.account() }}
      </p>

      <div style="display:flex; gap:10px;">
        <button class="nav-btn primary" (click)="web3.cambiarWallet()">Cambiar</button>
        <button class="nav-btn" style="background:#dc2626;" (click)="web3.disconnectWallet()">Salir</button>
      </div>
    </div>
  }

  <div class="hero">
    <div>
      <h1>TicketChain</h1>
      <p>
        Compra, transfiere y valida boletos NFT con tecnología Blockchain.
      </p>

      <div style="display:flex; gap:15px; margin-top:25px;">
        @if(!web3.account()){
          <button class="nav-btn primary" (click)="web3.connectWallet()">
            🔗 Conectar Wallet
          </button>
        }

        <button class="nav-btn" (click)="cargarBoletosDesdeBlockchain(); mostrarMisBoletos = true">
          🎟️ Ver mis boletos
        </button>
      </div>
    </div>

    <div class="hero-card">
      <div class="ticket-icon">🎟️</div>
      <h2>NFT ERC-721</h2>
      <p>Cada boleto es único, verificable y transferible entre wallets.</p>
    </div>
  </div>

 <div class="stats">

  <div class="stat">
    <div class="icon-box">🎟️</div>
    <div>
      <h3>{{ misBoletos.length }}</h3>
      <p>NFTs emitidos</p>
    </div>
  </div>

  <div class="stat">
    <div class="icon-box">👥</div>
    <div>
      <h3>{{ contarWallets() }}</h3>
      <p>Wallets participantes</p>
    </div>
  </div>

  <div class="stat">
    <div class="icon-box">🔁</div>
    <div>
      <h3>{{ contarTransferencias() }}</h3>
      <p>Transferencias</p>
    </div>
  </div>

  <div class="stat">
    <div class="icon-box">🔗</div>
    <div>
      <h3>Sepolia</h3>
      <p>Red blockchain</p>
    </div>
  </div>

</div>

  <div class="steps">
    <h2 style="text-align:center;">¿Cómo funciona TicketChain?</h2>

   <div class="step">
  <div class="step-number">1</div>

  <div class="icon-box">👛</div>

  <div>
    <h3>Conecta tu wallet</h3>
    <p>Usa MetaMask para acceder a la plataforma.</p>
  </div>
</div>

<div class="step">
  <div class="step-number">2</div>

  <div class="icon-box">🎟️</div>

  <div>
    <h3>Compra tu boleto NFT</h3>
    <p>El contrato genera un token ERC-721 único.</p>
  </div>
</div>

<div class="step">
  <div class="step-number">3</div>

  <div class="icon-box">🛡️</div>

  <div>
    <h3>Transfiere o valida</h3>
    <p>Envía el boleto a otra wallet o verifica su autenticidad.</p>
  </div>
</div>
  </div>

  <div class="feature-grid">

  <div class="feature-card">
    <div class="icon-box">🛡️</div>
    <div>
      <h3>Seguro</h3>
      <p>Evita falsificaciones gracias a la tecnología Blockchain.</p>
    </div>
  </div>

  <div class="feature-card">
    <div class="icon-box">🎫</div>
    <div>
      <h3>NFT ERC-721</h3>
      <p>Cada boleto es único e intransferible por terceros.</p>
    </div>
  </div>

  <div class="feature-card">
    <div class="icon-box">➡️</div>
    <div>
      <h3>Transferible</h3>
      <p>Transfiere tu boleto a otra wallet de forma rápida y segura.</p>
    </div>
  </div>

  <div class="feature-card">
    <div class="icon-box">📦</div>
    <div>
      <h3>Blockchain</h3>
      <p>Registro permanente y verificable en la red Ethereum.</p>
    </div>
  </div>

</div>


@if(mostrarValidarBoleto){
<div style="position:fixed; inset:0; background:rgba(0,0,0,.55); z-index:1000; display:flex; justify-content:center; align-items:center;">

  <div class="modal-blanco" style="background:white; color:#111; width:520px; max-height:80vh; overflow:auto; border-radius:25px; padding:30px;">

    <button
    (click)="mostrarValidarBoleto = false"
    style="background:#dc2626; color:white; border:none; padding:10px 18px; border-radius:10px; font-weight:bold;">
    ← Regresar
    </button>

    <h2>🎫 Validar boleto</h2>

    <p style="color:#555;">
      Ingresa el ID del boleto para verificar su autenticidad.
    </p>

    <input
      [(ngModel)]="boletoValidar"
      placeholder="Ejemplo: TC-813869"
      style="width:100%; padding:14px; border-radius:12px; border:1px solid #ccc; margin-top:15px;"
    >

    <button
      (click)="validarBoleto()"
      style="margin-top:15px; width:100%; background:#7c3aed; color:white; border:none; padding:14px 25px; border-radius:12px; font-weight:bold; cursor:pointer;">
      Validar boleto
    </button>

    @if(resultadoValidacion){
      <div style="background:#f4f6fb; color:#111; padding:18px; border-radius:15px; margin-top:20px;">
        <b>{{ resultadoValidacion }}</b>
      </div>
    }

    @if(boletoEncontradoValidacion && boletoEncontradoValidacion.estado !== 'Usado'){
      <button
        (click)="usarBoleto()"
        style="margin-top:15px; width:100%; background:#22c55e; color:white; border:none; padding:14px 25px; border-radius:12px; font-weight:bold; cursor:pointer;">
        🎫 Marcar como usado
      </button>
    }

  </div>
</div>
}



@if(mostrarMisBoletos){
<div style="position:fixed; inset:0; background:rgba(0,0,0,.55); z-index:1000; display:flex; justify-content:center; align-items:center;">

  <div class="modal-blanco" style="background:white; color:#111; width:520px; max-height:80vh; overflow:auto; border-radius:25px; padding:30px;">

    <button
    (click)="mostrarMisBoletos = false"
    style="background:#dc2626; color:white; border:none; padding:10px 18px; border-radius:10px; font-weight:bold;">
    ← Regresar
    </button>

    <h2>🎟️ Mis boletos</h2>

    @if(misBoletosPropios().length === 0){
  <p>No tienes boletos en esta wallet.</p>
}

@for(
boleto of misBoletosPropios();
track boleto.id
){
      <div style="background:#f4f6fb; padding:18px; border-radius:18px; margin-top:15px;">
        <h3>{{ boleto.nombre }}</h3>
        <p><b>ID:</b> {{ boleto.id }}</p>
        <p><b>ID Blockchain:</b> #{{ boleto.idBlockchain }}</p>
        <p><b>NFT:</b> ERC-721 TicketChain 🎟️</p>
<p><b>Token:</b> #{{ boleto.idBlockchain }}</p>
        <p><b>Sección:</b> {{ boleto.seccion }}</p>
        <p><b>Cantidad:</b> {{ boleto.cantidad }}</p>
        <p><b>Total:</b> {{ boleto.total }} ETH</p>
        <p><b>Dueño:</b> {{ boleto.comprador }}</p>
        <p><b>Correo:</b> {{ boleto.correo }}</p>
        <p><b>Estado:</b> {{ boleto.estado }}</p>
       <h4 style="margin-top:15px;">📜 Historial de movimientos</h4>

@for(mov of boleto.historial; track mov.fecha){
  <div style="background:white; padding:10px; border-radius:10px; margin-top:8px;">
    <p><b>Acción:</b> {{ mov.accion }}</p>
    <p><b>Fecha:</b> {{ mov.fecha }}</p>

    @if(mov.wallet){
      <p><b>Wallet:</b> {{ mov.wallet }}</p>
    }

    @if(mov.de){
      <p><b>De:</b> {{ mov.de }}</p>
    }

    @if(mov.para){
      <p><b>Para:</b> {{ mov.para }}</p>
    }
  </div>
} 

       @if(boleto.estado !== 'Transferido' &&
    boleto.estado !== 'Usado'){

<button
(click)="boletoParaTransferir = boleto"
style="
margin-top:10px;
width:100%;
background:#7c3aed;
color:white;
border:none;
padding:12px;
border-radius:12px;">
Transferir boleto
</button>

}

@if(boletoParaTransferir === boleto){
  <input
  [(ngModel)]="walletDestino"
  placeholder="Wallet destino"
  style="width:100%; padding:12px; border-radius:10px; border:1px solid #ccc; margin-top:10px;">

  <button
  (click)="transferirBoleto(boleto); boletoParaTransferir = null"
  style="margin-top:10px; width:100%; background:#22c55e; color:white; border:none; padding:12px; border-radius:12px;">
    Confirmar transferencia
  </button>

  <button
  (click)="boletoParaTransferir = null"
  style="margin-top:10px; width:100%; background:#dc2626; color:white; border:none; padding:12px; border-radius:12px;">
    Cancelar
  </button>
}
      </div>
    }
  </div>
</div>
}




@if(!eventoSeleccionado){
  <section style="background:#020617; padding:60px 50px; color:white;">

    <h2 style="
      font-size:30px;
      text-align:left;
      color:white;
      margin-left:20px;
      margin-bottom:5px;
      display:inline-block;
      border-bottom:3px solid #a855f7;
      padding-bottom:8px;">
      Eventos disponibles
    </h2>

    <div style="
      display:grid;
      grid-template-columns:repeat(3, 1fr);
      gap:25px;
      margin-top:30px;">
      
      @for (evento of eventos; track evento.nombre) {
        <div style="
          background:#081225;
          border:1px solid rgba(124,58,237,.45);
          border-radius:18px;
          padding:18px;
          display:grid;
          grid-template-columns:130px 1fr;
          gap:20px;
          color:white;
          box-shadow:0 0 25px rgba(124,58,237,.18);">

         <div style="height:180px; overflow:hidden;">
  <img
    [src]="evento.imagen"
    [alt]="evento.nombre"
    style="
      width:100%;
      height:100%;
      object-fit:cover;
      display:block;
    ">
</div>

          <div>
            <div style="display:flex; justify-content:space-between; align-items:center;">
              <h3 style="color:white; margin:0;">{{ evento.nombre }}</h3>
              <span style="background:#7c3aed; color:white; padding:5px 10px; border-radius:8px; font-size:12px; font-weight:bold;">
                NFT
              </span>
            </div>

            <p style="color:#cbd5e1; font-size:14px;">{{ evento.descripcion }}</p>
            <p style="color:#cbd5e1;"><b style="color:white;">📅</b> {{ evento.fecha }}</p>
            <p style="color:#cbd5e1;"><b style="color:white;">📍</b> {{ evento.lugar }}</p>

            <button
              (click)="eventoSeleccionado = evento; seccionSeleccionada = null; cantidadBoletos = 1"
              style="
                width:100%;
                padding:11px;
                border:1px solid #a855f7;
                border-radius:10px;
                background:transparent;
                color:white;
                font-weight:bold;
                cursor:pointer;">
              Ver evento
            </button>
          </div>

        </div>
      }
    </div>
  </section>
}

@if(eventoSeleccionado){
  <section style="background:#111827; color:white; padding:40px; border-radius:25px; margin:40px auto; max-width:900px;">
    <button
      (click)="eventoSeleccionado = null; seccionSeleccionada = null"
      style="background:#dc2626;color:white;border:none;padding:10px 18px;border-radius:10px;margin-bottom:20px;font-weight:bold;cursor:pointer;">
      ← Regresar
    </button>

    <img
  [src]="eventoSeleccionado.imagen"
  [alt]="eventoSeleccionado.nombre"
  style="
    width:100%;
    height:280px;
    object-fit:cover;
    border-radius:20px;
    margin-bottom:20px;
  ">

    <h2 style="font-size:38px; color:white;"> {{ eventoSeleccionado.nombre }}</h2>
    <p style="font-size:18px; color:#c7c7d9;">{{ eventoSeleccionado.descripcion }}</p>
    <p><b>📍 Lugar:</b> {{ eventoSeleccionado.lugar }}</p>
    <p><b>📅 Fecha:</b> {{ eventoSeleccionado.fecha }}</p>

    <h3 style="margin-top:30px;">Selecciona una sección</h3>

    <div style="display:flex; gap:20px; flex-wrap:wrap; margin-top:20px;">
      @for(seccion of eventoSeleccionado.secciones; track seccion.nombre){
        <div
          (click)="seccionSeleccionada = seccion"
          style="background:#081225; color:white; padding:20px; border-radius:18px; width:220px; cursor:pointer; border:3px solid #7c3aed;">
          <h3 style="color:white;">{{ seccion.nombre }}</h3>
          <p style="font-size:22px; font-weight:bold; color:#a855f7;">{{ seccion.precio }} ETH</p>
        </div>
      }
    </div>

    <h3 style="margin-top:35px;">Cantidad de boletos</h3>

    <input
      type="number"
      [(ngModel)]="cantidadBoletos"
      min="1"
      max="5"
     style="

padding:14px;

width:180px;

border-radius:12px;

border:1px solid #7c3aed;

background:#081225;

color:white;

font-size:18px;

font-weight:bold;

text-align:center;

box-shadow:0 0 15px rgba(124,58,237,.25);

">

   @if(seccionSeleccionada){
  <div style="
    margin-top:30px;
    background:#081225;
    color:white;
    padding:25px;
    border-radius:20px;
    border:1px solid rgba(124,58,237,.4);
    box-shadow:0 0 20px rgba(124,58,237,.25);
  ">

        <h2 style="color:#a855f7"> Total: {{ seccionSeleccionada.precio * cantidadBoletos }} ETH</h2>

        <input
[(ngModel)]="nombreComprador"
placeholder="Nombre completo"
style="
width:100%;
padding:14px;
margin-top:15px;
border-radius:10px;
border:1px solid #334155;
background:#0f172a;
color:white;">
        <input [(ngModel)]="correoComprador" placeholder="Correo electrónico" style="width:100%; padding:14px; margin-top:15px; border-radius:10px; border:1px solid #334155; background:#0f172a; color:white;">
        <input [(ngModel)]="telefonoComprador" placeholder="Número telefónico" style="width:100%; padding:14px; margin-top:15px; border-radius:10px; border:1px solid #334155; background:#0f172a; color:white;">

        <button
          (click)="comprarBoleto(eventoSeleccionado)"
          style="margin-top:25px; width:100%; padding:16px; border:none; border-radius:15px; background:#7c3aed; color:white; font-size:18px; font-weight:bold;">
          Comprar boletos
        </button>
      </div>
    }
  </section>
}
`
})
export class App {
  public web3 = inject(Web3Service);
  protected readonly title = signal('angular-hardhat-starter-dapp');

  contarTransferencias() {
  let total = 0;

  for (const boleto of this.misBoletos) {
    total += boleto.historial?.filter(
      (h:any) => h.accion === 'Transferencia'
    ).length || 0;
  }

  return total;
}

contarWallets() {
  const wallets = new Set<string>();

  for (const boleto of this.misBoletos) {
    if (boleto.wallet) {
      wallets.add(boleto.wallet.toLowerCase());
    }
  }

  return wallets.size;
}

eventos = [
  {
    nombre: 'Concierto TecFest',
    tipo: 'Concierto',
    fecha: '15 junio 2026',
    lugar: 'Auditorio Veracruz',
    imagen: '/eventos/concierto.jpeg',
    descripcion: 'Concierto estudiantil con artistas locales y música en vivo.',
    secciones: [
      { nombre: 'General', precio: 0.000001 },
      { nombre: 'VIP', precio: 0.00002 },
      { nombre: 'Platino', precio: 0.0004 }
    ]
  },
  {
    nombre: 'Obra: Romeo y Julieta',
    tipo: 'Teatro',
    fecha: '20 junio 2026',
    lugar: 'Teatro Principal',
    imagen: '/eventos/teatro.jpeg',
    descripcion: 'Presentación teatral clásica con acceso digital validado por blockchain.',
    secciones: [
      { nombre: 'Balcón', precio: 0.000008 },
      { nombre: 'Preferente', precio: 0.000018 },
      { nombre: 'VIP', precio: 0.0003 }
    ]
  },
  {
    nombre: 'Blockchain Summit',
    tipo: 'Conferencia',
    fecha: '25 junio 2026',
    lugar: 'Centro de Convenciones',
    imagen: '/eventos/blockchain.jpeg',
    descripcion: 'Conferencia sobre Web3, contratos inteligentes y aplicaciones descentralizadas.',
    secciones: [
      { nombre: 'Estudiante', precio: 0.000006 },
      { nombre: 'General', precio: 0.000012 },
      { nombre: 'Premium', precio: 0.00025 }
    ]
  },
  {
    nombre: 'Final Fútbol Universitario',
    tipo: 'Deporte',
    fecha: '30 junio 2026',
    lugar: 'Estadio Tecnológico',
    imagen: '/eventos/futbol.jpeg',
    descripcion: 'Final deportiva universitaria con boletos digitales transferibles.',
    secciones: [
      { nombre: 'Grada', precio: 0.000007 },
      { nombre: 'Preferente', precio: 0.000015 },
      { nombre: 'Palco', precio: 0.00035 }
    ]
  },
  {
    nombre: 'Gaming Night',
    tipo: 'Gaming',
    fecha: '5 julio 2026',
    lugar: 'Arena Gamer',
    imagen: '/eventos/gaming.jpeg',
    descripcion: 'Torneo gamer nocturno con acceso digital y validación blockchain.',
    secciones: [
      { nombre: 'Entrada General', precio: 0.000009 },
      { nombre: 'Jugador', precio: 0.00002 },
      { nombre: 'VIP Gamer', precio: 0.00035 }
    ]
  }
];

eventoSeleccionado:any = null;

seccionSeleccionada:any = null;

cantidadBoletos = 1;

totalEth = 0;

correoComprador = '';

telefonoComprador = '';

nombreComprador = '';

mostrarMisBoletos = false;

boletoParaTransferir: any = null;

mostrarMenuWallet = false;

mostrarValidarBoleto = false;

async comprarBoleto(evento:any){

  if(!this.web3.account()){
    alert('Primero conecta tu wallet');
    return;
  }

  if(!this.seccionSeleccionada){
    alert('Selecciona una sección');
    return;
  }

  if(this.cantidadBoletos < 1 || this.cantidadBoletos > 5){
    alert('Máximo 5 boletos');
    return;
  }

  const totalCompra =
this.seccionSeleccionada.precio * this.cantidadBoletos;

const walletCobro =
'0x6160fe65349a82EA491A642999172d1923adfd9A';

const pagoCorrecto = await this.web3.pagarBoleto(
walletCobro,
totalCompra.toString()
);

if (!pagoCorrecto) {
  alert('No se completó el pago');
  return;
}
console.log("PAGO CORRECTO")

const idBlockchain = await this.web3.crearTicketBlockchain(evento.nombre);

if (idBlockchain === null) {
  alert('El pago se hizo, pero no se registró el boleto en blockchain');
  return;
}

  const boleto = {
    nombre: evento.nombre,
    imagen: evento.imagen,
    seccion: this.seccionSeleccionada.nombre,
    precio: this.seccionSeleccionada.precio,
    cantidad: this.cantidadBoletos,
    total: this.seccionSeleccionada.precio * this.cantidadBoletos,
    comprador: this.nombreComprador,
    correo: this.correoComprador,
    telefono: this.telefonoComprador,
    wallet: this.web3.account(),
   id: 'TC-' + Math.floor(Math.random() * 1000000),
idBlockchain: idBlockchain,
estado: 'Activo',
historial: [
  {
    accion: 'Compra',
    wallet: this.web3.account(),
    fecha: new Date().toLocaleString()
  }
]

  };
console.log("CREANDO BOLETO");
console.log(boleto);

  this.misBoletos.push(boleto);


  localStorage.setItem(
'misBoletos',
JSON.stringify(this.misBoletos)
);

  alert('Compra realizada. Boleto agregado a Mis boletos');

  this.eventoSeleccionado = null;
  this.seccionSeleccionada = null;
  this.cantidadBoletos = 1;
  this.nombreComprador = '';
  this.correoComprador = '';
  this.telefonoComprador = '';
}

async cargarBoletosDesdeBlockchain() {

  if (!this.web3.account()) {
    alert('Primero conecta tu wallet');
    return;
  }

  const total = await this.web3.obtenerTotalTickets();

  for (let i = 1; i <= total; i++) {

    const ticket = await this.web3.obtenerTicketBlockchain(i);

    if (
      ticket &&
      ticket.propietario.toLowerCase() === this.web3.account()?.toLowerCase()
    ) {

      const yaExiste = this.misBoletos.some(
        b => b.idBlockchain === ticket.idBlockchain
      );

      if (!yaExiste) {
        this.misBoletos.push({
          nombre: ticket.evento,
          imagen: '🎟️',
          seccion: 'Registrado en blockchain',
          precio: 0,
          cantidad: 1,
          total: 0,
          comprador: 'Propietario actual',
          correo: 'No disponible',
          telefono: '',
          wallet: ticket.propietario,
          id: 'TC-BLOCK-' + ticket.idBlockchain,
          idBlockchain: ticket.idBlockchain,
          estado: ticket.usado ? 'Usado' : 'Transferido',
          historial: [
            {
              accion: 'Cargado desde blockchain',
              wallet: ticket.propietario,
              fecha: new Date().toLocaleString()
            }
          ]
        });
      }
    }
  }

  localStorage.setItem(
    'misBoletos',
    JSON.stringify(this.misBoletos)
  );

  alert('Boletos cargados desde blockchain');
}

misBoletos:any[] = [];

misBoletosPropios() {
  return this.misBoletos.filter(
    b => b.wallet?.toLowerCase() === this.web3.account()?.toLowerCase()
  );
}

ngOnInit() {

if (typeof window !== 'undefined') {

const boletosGuardados =
localStorage.getItem('misBoletos');

if (boletosGuardados) {
this.misBoletos =
JSON.parse(boletosGuardados);
}

}

}

walletDestino='';
boletoValidar = '';
resultadoValidacion = '';
boletoEncontradoValidacion:any = null;


async transferirBoleto(boleto:any){

  if(!this.walletDestino){
    alert('Ingresa una wallet');
    return;
  }

  const transferenciaBlockchain =
  await this.web3.transferirTicketBlockchain(
    boleto.idBlockchain,
    this.walletDestino.trim()
  );

if (!transferenciaBlockchain) {
  alert('No se pudo transferir en blockchain');
  return;
}

  boleto.wallet = this.walletDestino.trim();
  boleto.estado = 'Transferido';

  boleto.historial.push({
  accion: 'Transferencia',
  de: this.web3.account(),
  para: this.walletDestino.trim(),
  fecha: new Date().toLocaleString()
});

  this.boletoParaTransferir = null;

  localStorage.setItem(
    'misBoletos',
    JSON.stringify(this.misBoletos)
  );

  alert(
    'Boleto "'+
    boleto.nombre+
    '" transferido a:\n'+
    this.walletDestino
  );

  this.walletDestino = '';
}
async validarBoleto(){

  if(!this.boletoValidar){
    alert('Ingresa el ID del boleto');
    return;
  }

  const boletoEncontrado = this.misBoletos.find(
    b => b.id.toLowerCase() === this.boletoValidar.toLowerCase().trim()
  );

  if(!boletoEncontrado){
    this.resultadoValidacion = '❌ Boleto no encontrado';
    return;
  }

  this.boletoEncontradoValidacion = boletoEncontrado;

  const propietarioBlockchain =
await this.web3.obtenerPropietarioBlockchain(
  boletoEncontrado.idBlockchain
);

const usadoBlockchain =
await this.web3.ticketUsadoBlockchain(
  boletoEncontrado.idBlockchain
);

if(propietarioBlockchain === null || usadoBlockchain === null){
  this.resultadoValidacion =
    '⚠️ Boleto encontrado localmente, pero no se pudo consultar blockchain';
  return;
}

if(usadoBlockchain){
  this.resultadoValidacion =
    '❌ Boleto ya fue usado según blockchain';
  return;
}

  if(boletoEncontrado.estado === 'Transferido'){
    this.resultadoValidacion =
      '⚠️ Boleto válido, pero fue transferido. Dueño actual: ' +
      boletoEncontrado.wallet;
    return;
  }

  if(boletoEncontrado.estado === 'Usado'){
    this.resultadoValidacion = '❌ Boleto ya fue usado';
    return;
  }

  this.resultadoValidacion =
    '✅ Boleto válido en blockchain. Dueño actual: ' + propietarioBlockchain;
}
async usarBoleto(){

  if(!this.boletoEncontradoValidacion){
    alert('Primero valida un boleto');
    return;
  }

  const usadoBlockchain =
await this.web3.usarTicketBlockchain(
  this.boletoEncontradoValidacion.idBlockchain
);

if(!usadoBlockchain){
  return;
}

  this.boletoEncontradoValidacion.estado = 'Usado';

  this.boletoEncontradoValidacion.historial.push({
    accion: 'Uso del boleto',
    wallet: this.boletoEncontradoValidacion.wallet,
    fecha: new Date().toLocaleString()
  });

  localStorage.setItem(
    'misBoletos',
    JSON.stringify(this.misBoletos)
  );

  this.resultadoValidacion = '✅ Boleto marcado como usado';
}
}