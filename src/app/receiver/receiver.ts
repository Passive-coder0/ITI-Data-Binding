import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-receiver',
  standalone: true,
  templateUrl: './receiver.html',
  styleUrls: ['./receiver.css']
})
export class ReceiverComponent {
  @Input() receivedMessage: string = '';
}
