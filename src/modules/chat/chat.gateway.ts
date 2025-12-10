import { ConnectedSocket, MessageBody, SubscribeMessage, WebSocketGateway, WebSocketServer } from "@nestjs/websockets";
import { Server, Socket } from 'socket.io';
import { PrismaService } from "src/services/prisma.service";
import { CreateMessageDto } from "./dto/message.dto";

@WebSocketGateway(3002, {cors: {origin: '*'}})
export class ChatGateway {

    @WebSocketServer() server: Server

    constructor(private prisma: PrismaService) {}
    
    @SubscribeMessage('sendMessage')
    async handleMessage(
        @MessageBody() createMessageDto: CreateMessageDto,
        @ConnectedSocket() client: Socket,
    ) {
        const message = await this.prisma.message.create({
            data: {
                content: createMessageDto.content,
                userId: createMessageDto.userId,
            },
            include: {
                user: true,
            },
        });

        // send to all
        this.server.emit('message', `Replied: ${createMessageDto.content}`);
    }
}