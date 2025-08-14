import { Component, signal } from '@angular/core';
import { SenderComponent } from './sender/sender';
import { ReceiverComponent } from './receiver/receiver';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [SenderComponent, ReceiverComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('Task-2');

  parentMessage: string = '';

  updateMessage(newMessage: string) {
    this.parentMessage = newMessage;
  }
}
