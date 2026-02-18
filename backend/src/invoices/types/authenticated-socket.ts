import { Socket } from 'socket.io';
import { UserPayload } from '../../auth/jwt.strategy';

export interface AuthenticatedSocket extends Socket {
  user: UserPayload;
}
