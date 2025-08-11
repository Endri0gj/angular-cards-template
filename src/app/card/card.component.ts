import { CommonModule } from '@angular/common';
import { Component ,Input} from '@angular/core';

@Component({
  selector: 'app-card',
  imports: [CommonModule],
  templateUrl: './card.component.html',
  styleUrl: './card.component.scss'
})
export class CardComponent {
  @Input() title: string = 'This is a default title';
  @Input() imageUrl: string = '/assets/default.jpg'; 
  @Input() username: string = 'Default Username';
  @Input() content: string = 'Default content for the card.';

  constructor() { }

}
