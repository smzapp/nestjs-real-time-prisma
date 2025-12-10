import { WebSocketGateway, WebSocketServer } from "@nestjs/websockets";
import { Server } from 'socket.io';
import { PrismaService } from "src/services/prisma.service";

@WebSocketGateway(3002, {cors: {origin: '*'}})
export class ChatGateway {

    @WebSocketServer() server: Server

    constructor(private prisma: PrismaService) {
        console.log('init');
    }
}