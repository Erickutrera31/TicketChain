import { Injectable, signal } from '@angular/core';
import { ethers } from 'ethers';

@Injectable({
  providedIn: 'root'
})

export class Web3Service {

  public account = signal<string | null>(null);

  private provider: any;
  private signer: any;
  private contract: any;

  private direccionContrato: string = "0xa29cC86B192847f12dE0eD897C8cbB6C5283754B";

  private abiString = [
  "function crearTicket(string memory _evento, address _propietario) public",
  "function transferirTicket(uint _id, address nuevoPropietario) public",
  "function usarTicket(uint _id) public",
  "function obtenerPropietario(uint _id) public view returns(address)",
  "function ticketUsado(uint _id) public view returns(bool)",
  "function contadorTickets() public view returns(uint)",
  "function tickets(uint) public view returns(uint id, string evento, address propietario, bool usado)"
];

  async connectWallet() {
  const ethereum = (window as any).ethereum;

  if (!ethereum) {
    alert("Por favor instala MetaMask");
    return;
  }

  try {
    await ethereum.request({
      method: "wallet_requestPermissions",
      params: [{ eth_accounts: {} }]
    });

    const accounts = await ethereum.request({
      method: "eth_requestAccounts"
    });

    this.account.set(accounts[0]);

  } catch (error) {
    console.error("Error al conectar wallet", error);
  }
}

async cambiarWallet() {

  this.disconnectWallet();

  const ethereum = (window as any).ethereum;

  if (!ethereum) {
    alert("Por favor instala MetaMask");
    return;
  }

  try {

    await ethereum.request({
      method: "wallet_requestPermissions",
      params: [{ eth_accounts: {} }]
    });

    const accounts = await ethereum.request({
      method: "eth_requestAccounts"
    });

    this.account.set(accounts[0]);

  } catch (error) {

    console.error("Error al cambiar wallet", error);

  }
}


  disconnectWallet (){
    this.account.set(null);
    this.provider = null;
    this.signer = null;
    this.contract = null;
  }
async pagarBoleto(
  destino: string,
  cantidadEth: string
): Promise<boolean> {

  try {

    const ethereum = (window as any).ethereum;

    if (!ethereum) {
      alert('MetaMask no detectado');
      return false;
    }

    this.provider =
      new ethers.BrowserProvider(ethereum);

    this.signer =
      await this.provider.getSigner();

    const tx =
      await this.signer.sendTransaction({
        to: destino,
        value: ethers.parseEther(cantidadEth)
      });

    await tx.wait();

    return true;

  } catch (error: any) {

    console.error(error);

    alert(
      'Error en transacción: ' +
      error.message
    );

    return false;
  }
}
async crearTicketBlockchain(nombreEvento: string): Promise<number | null> {

  try {

    const ethereum = (window as any).ethereum;

    if (!ethereum) {
      alert('MetaMask no detectado');
      return null;
    }

    this.provider = new ethers.BrowserProvider(ethereum);
    this.signer = await this.provider.getSigner();

    this.contract = new ethers.Contract(
      this.direccionContrato,
      this.abiString,
      this.signer
    );

    const tx = await this.contract.crearTicket(
      nombreEvento,
      this.account()
    );

    await tx.wait();

    const contador = await this.contract.contadorTickets();

    return Number(contador);

  } catch (error: any) {
    console.error(error);
    alert('Error creando ticket en blockchain: ' + error.message);
    return null;
  }
}
async transferirTicketBlockchain(
  idBlockchain: number,
  walletDestino: string
): Promise<boolean> {

  try {
    const ethereum = (window as any).ethereum;

    if (!ethereum) {
      alert('MetaMask no detectado');
      return false;
    }

    this.provider = new ethers.BrowserProvider(ethereum);
    this.signer = await this.provider.getSigner();

    this.contract = new ethers.Contract(
      this.direccionContrato,
      this.abiString,
      this.signer
    );

    const tx = await this.contract.transferirTicket(
      idBlockchain,
      walletDestino
    );

    await tx.wait();

    return true;

  } catch (error: any) {
    console.error(error);
    alert('Error transfiriendo en blockchain: ' + error.message);
    return false;
  }
}
async usarTicketBlockchain(
  idBlockchain: number
): Promise<boolean> {

  try {

    const ethereum = (window as any).ethereum;

    if (!ethereum) {
      alert('MetaMask no detectado');
      return false;
    }

    this.provider =
      new ethers.BrowserProvider(ethereum);

    this.signer =
      await this.provider.getSigner();

    this.contract =
      new ethers.Contract(
        this.direccionContrato,
        this.abiString,
        this.signer
      );

    const tx = await this.contract.usarTicket(
  idBlockchain,
  {
    gasLimit: 100000
  }
);

    await tx.wait();

    return true;

  } catch (error: any) {

    console.error(error);

    alert(
      'Error usando boleto: ' +
      error.message
    );

    return false;
  }
}
async obtenerPropietarioBlockchain(idBlockchain: number): Promise<string | null> {
  try {
    const ethereum = (window as any).ethereum;
    this.provider = new ethers.BrowserProvider(ethereum);

    this.contract = new ethers.Contract(
      this.direccionContrato,
      this.abiString,
      this.provider
    );

    const propietario = await this.contract.obtenerPropietario(idBlockchain);
    return propietario;

  } catch (error: any) {
    console.error(error);
    return null;
  }
}

async ticketUsadoBlockchain(idBlockchain: number): Promise<boolean | null> {
  try {
    const ethereum = (window as any).ethereum;
    this.provider = new ethers.BrowserProvider(ethereum);

    this.contract = new ethers.Contract(
      this.direccionContrato,
      this.abiString,
      this.provider
    );

    const usado = await this.contract.ticketUsado(idBlockchain);
    return usado;

  } catch (error: any) {
    console.error(error);
    return null;
  }
}
async obtenerTotalTickets(): Promise<number> {
  const ethereum = (window as any).ethereum;
  this.provider = new ethers.BrowserProvider(ethereum);

  this.contract = new ethers.Contract(
    this.direccionContrato,
    this.abiString,
    this.provider
  );

  const total = await this.contract.contadorTickets();
  return Number(total);
}

async obtenerTicketBlockchain(idBlockchain: number): Promise<any | null> {
  try {
    const ethereum = (window as any).ethereum;
    this.provider = new ethers.BrowserProvider(ethereum);

    this.contract = new ethers.Contract(
      this.direccionContrato,
      this.abiString,
      this.provider
    );

    const ticket = await this.contract.tickets(idBlockchain);
    const propietario = await this.contract.obtenerPropietario(idBlockchain);
    const usado = await this.contract.ticketUsado(idBlockchain);

    return {
      idBlockchain,
      evento: ticket.evento,
      propietario,
      usado
    };

  } catch {
    return null;
  }
}
}