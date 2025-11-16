import { io, Socket } from 'socket.io-client';

const URL = 'http://localhost:5000'; // The backend URL

class WebSocketService {
  private socket: Socket;

  constructor() {
    this.socket = io(URL, {
      autoConnect: false,
    });
  }

  public connect(): void {
    this.socket.connect();
  }

  public disconnect(): void {
    this.socket.disconnect();
  }

  public on(event: string, callback: (data: any) => void): void {
    this.socket.on(event, callback);
  }

  public emit(event: string, data: any): void {
    this.socket.emit(event, data);
  }
}

export const websocketService = new WebSocketService();
