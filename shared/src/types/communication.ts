export interface Post {
  id: string;
  tenantId: string;
  authorId: string;
  channelId?: string;
  type: PostType;
  content: string;
  attachments: PostAttachment[];
  mentions: string[];
  reactions: PostReaction[];
  comments: Comment[];
  isPinned: boolean;
  isEdited: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export enum PostType {
  ANNOUNCEMENT = 'ANNOUNCEMENT',
  UPDATE = 'UPDATE',
  QUESTION = 'QUESTION',
  ACHIEVEMENT = 'ACHIEVEMENT',
  DEAL = 'DEAL',
  GENERAL = 'GENERAL',
}

export interface PostAttachment {
  type: 'image' | 'video' | 'document' | 'link';
  url: string;
  name?: string;
  thumbnail?: string;
}

export interface PostReaction {
  userId: string;
  emoji: string;
  createdAt: Date;
}

export interface Comment {
  id: string;
  postId: string;
  authorId: string;
  content: string;
  mentions: string[];
  isEdited: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface Channel {
  id: string;
  tenantId: string;
  name: string;
  description?: string;
  type: ChannelType;
  isPrivate: boolean;
  members: string[];
  createdBy: string;
  createdAt: Date;
  updatedAt: Date;
}

export enum ChannelType {
  ANNOUNCEMENT = 'ANNOUNCEMENT',
  GENERAL = 'GENERAL',
  DEALS = 'DEALS',
  COLLABORATION = 'COLLABORATION',
  CUSTOM = 'CUSTOM',
}

export interface Message {
  id: string;
  tenantId: string;
  conversationId: string;
  senderId: string;
  recipientId?: string;
  content: string;
  attachments: MessageAttachment[];
  isRead: boolean;
  readAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}

export interface MessageAttachment {
  type: 'image' | 'video' | 'document' | 'audio';
  url: string;
  name: string;
  size: number;
  mimeType: string;
}

export interface Conversation {
  id: string;
  tenantId: string;
  type: ConversationType;
  participants: string[];
  lastMessage?: Message;
  unreadCount: Record<string, number>;
  createdAt: Date;
  updatedAt: Date;
}

export enum ConversationType {
  DIRECT = 'DIRECT',
  GROUP = 'GROUP',
}

export interface Notification {
  id: string;
  userId: string;
  tenantId: string;
  type: NotificationType;
  title: string;
  message: string;
  relatedTo?: NotificationRelation;
  isRead: boolean;
  readAt?: Date;
  actionUrl?: string;
  createdAt: Date;
}

export enum NotificationType {
  MENTION = 'MENTION',
  COMMENT = 'COMMENT',
  TASK_ASSIGNED = 'TASK_ASSIGNED',
  TASK_DUE = 'TASK_DUE',
  DEAL_UPDATE = 'DEAL_UPDATE',
  LEAD_ASSIGNED = 'LEAD_ASSIGNED',
  MESSAGE = 'MESSAGE',
  DOCUMENT_SIGNATURE = 'DOCUMENT_SIGNATURE',
  SYSTEM = 'SYSTEM',
}

export interface NotificationRelation {
  type: 'post' | 'comment' | 'task' | 'deal' | 'message' | 'document';
  id: string;
}

export interface CreatePostDto {
  channelId?: string;
  type: PostType;
  content: string;
  attachments?: PostAttachment[];
  mentions?: string[];
}

export interface CreateMessageDto {
  recipientId?: string;
  conversationId?: string;
  content: string;
  attachments?: MessageAttachment[];
}

export interface CreateChannelDto {
  name: string;
  description?: string;
  type: ChannelType;
  isPrivate: boolean;
  members?: string[];
}

// Socket.IO Events
export enum SocketEvent {
  // Connection
  CONNECT = 'connect',
  DISCONNECT = 'disconnect',

  // Posts & Feed
  POST_CREATED = 'post:created',
  POST_UPDATED = 'post:updated',
  POST_DELETED = 'post:deleted',
  COMMENT_CREATED = 'comment:created',

  // Messages
  MESSAGE_SENT = 'message:sent',
  MESSAGE_READ = 'message:read',
  TYPING_START = 'typing:start',
  TYPING_STOP = 'typing:stop',

  // Notifications
  NOTIFICATION_CREATED = 'notification:created',

  // Tasks & Deals
  TASK_UPDATED = 'task:updated',
  DEAL_UPDATED = 'deal:updated',

  // Presence
  USER_ONLINE = 'user:online',
  USER_OFFLINE = 'user:offline',
}
