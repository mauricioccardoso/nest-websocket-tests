import { JwtService } from '@nestjs/jwt';
import { OnGatewayConnection, WebSocketGateway } from '@nestjs/websockets';
import { UserPayload } from './jwt.strategy';

@WebSocketGateway()
export class AuthGateway implements OnGatewayConnection {
  constructor(private jwt: JwtService) {}

  handleConnection(client: any, ...args: any[]) {
    const token = client.handshake.headers?.authorization?.split(' ')[1];

    if (!token) {
      client.disconnect();
      return;
    }

    try {
      const payload = this.jwt.verify<UserPayload>(token);
      client.user = payload;
    } catch (error) {
      client.disconnect();
    }
  }
}
