// Desenvolupat per deivid - 14/12/2025
import { Component } from '@angular/core';
import { NgFor, NgClass } from '@angular/common';

interface Artist {
  name: string;
  img: string;
}

@Component({
  selector: 'app-artists',
  standalone: true,
  imports: [NgFor, NgClass],
  templateUrl: './artists.component.html',
  styleUrls: ['./artists.component.css']
})
export class ArtistsComponent {
  artists: Artist[] = [
  { name: 'Frida Kahlo', img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a1/Frida_Kahlo%2C_by_Guillermo_Kahlo_2.jpg/250px-Frida_Kahlo%2C_by_Guillermo_Kahlo_2.jpg' },
  { name: 'Pablo Picasso', img: 'https://www.fundacionmapfre.org/media/arte-cultura/colecciones/pablo-picasso/picasso-435x518-1.jpg' },
  { name: 'Salvador Dalí', img: 'https://www.imaginart-gallery.com/wp-content/uploads/2025/01/dali.jpg' }
];
  hoverIndex: number | null = null;

  onEnter(i: number) { this.hoverIndex = i; }
  onLeave() { this.hoverIndex = null; }
}
