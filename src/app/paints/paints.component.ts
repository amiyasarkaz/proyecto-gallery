// Desenvolupat per deivid - 14/12/2025
import { Component } from '@angular/core';
import { NgFor, NgClass } from '@angular/common';

interface Paint {
  title: string;
  img: string;
}

@Component({
  selector: 'app-paints',
  standalone: true,
  imports: [NgFor, NgClass],
  templateUrl: './paints.component.html',
  styleUrls: ['./paints.component.css']
})
export class PaintsComponent {
  paints: Paint[] = [
    { title: 'La noche estrellada', img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/ea/Van_Gogh_-_Starry_Night_-_Google_Art_Project.jpg/1200px-Van_Gogh_-_Starry_Night_-_Google_Art_Project.jpg' },
    { title: 'El grito', img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/f/f4/The_Scream.jpg/250px-The_Scream.jpg' },
    { title: 'La persistencia de la memoria', img: 'https://historia-arte.com/_/eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJpbSI6WyJcL2FydHdvcmtcL2ltYWdlRmlsZVwvbnljLTItMjY4LmpwZyIsInJlc2l6ZSw2MDAsNjAwIl19.d8RQGol_J1Zdb7_rISS5XuharJRmbii-BY7A0iZv5ck.jpg' }
  ];

  hoverIndex: number | null = null;

  onEnter(i: number) { this.hoverIndex = i; }
  onLeave() { this.hoverIndex = null; }
}
