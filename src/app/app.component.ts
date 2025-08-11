import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CardComponent } from "./card/card.component";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, CardComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  posts =[
    {
      title: 'My first post',
      username: 'apartment1',
      content: 'This is the content of my first post.',
      imageUrl: 'assets/apartment1.jpg'
    },
    {
      title: 'My second post',
      username: 'apartment2',
      content: 'This is the content of my second post.',
      imageUrl: 'assets/apartment2.jpg'
    },
    {
      title: 'My third post',
      username: 'apartment1',
      content: 'This is the content of my third post.',
      imageUrl: 'assets/apartment3.jpg'
    }
  ]
  
}
