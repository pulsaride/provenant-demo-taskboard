// Typed client of the REST endpoints that replace the JSF backing bean `aiChatController`.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { CommandAnswer } from '../ui/dialog-host';
import { AiChatControllerAllConversationsView, AiChatControllerMyConversationsView } from './models';
import { query } from './query';

@Injectable({ providedIn: 'root' })
export class AiChatControllerApi {
  private readonly http = inject(HttpClient);

  /** GET /api/aiChatController/allConversations */
  getAllConversations(): Observable<AiChatControllerAllConversationsView[]> {
    return this.http.get<AiChatControllerAllConversationsView[]>('/api/aiChatController/allConversations');
  }

  /** POST /api/aiChatController/clearAttachment */
  clearAttachment(body: string): Observable<void> {
    return this.http.post<void>('/api/aiChatController/clearAttachment', body);
  }

  /** GET /api/aiChatController/editingTitle */
  getEditingTitle(): Observable<string> {
    return this.http.get<string>('/api/aiChatController/editingTitle');
  }

  /** GET /api/aiChatController/myConversations */
  getMyConversations(): Observable<AiChatControllerMyConversationsView[]> {
    return this.http.get<AiChatControllerMyConversationsView[]>('/api/aiChatController/myConversations');
  }

  /** GET /api/aiChatController/pendingAttachmentName */
  getPendingAttachmentName(): Observable<string> {
    return this.http.get<string>('/api/aiChatController/pendingAttachmentName');
  }

  /** POST /api/aiChatController/sendMessage */
  sendMessage(body: string): Observable<CommandAnswer> {
    return this.http.post<CommandAnswer>('/api/aiChatController/sendMessage', body);
  }

  /** POST /api/aiChatController/startNewConversation */
  startNewConversation(): Observable<void> {
    return this.http.post<void>('/api/aiChatController/startNewConversation', null);
  }

  /** POST /api/aiChatController/toAiChat */
  toAiChat(): Observable<void> {
    return this.http.post<void>('/api/aiChatController/toAiChat', null);
  }

  /** GET /api/aiChatController/userInput */
  getUserInput(): Observable<string> {
    return this.http.get<string>('/api/aiChatController/userInput');
  }
}
