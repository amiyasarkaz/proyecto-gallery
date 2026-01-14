// Desenvolupat per deivid - 14/12/2025
import { Component } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { NgClass } from '@angular/common';

@Component({
  selector: 'app-gallery',
  standalone: true,
  imports: [RouterLink, RouterOutlet, NgClass],
  templateUrl: './gallery.component.html',
  styleUrls: ['./gallery.component.css']
})
export class GalleryComponent {
  hoverArtists = false;
  hoverPaints = false;

  onEnterArtists() { this.hoverArtists = true; }
  onLeaveArtists() { this.hoverArtists = false; }

  onEnterPaints() { this.hoverPaints = true; }
  onLeavePaints() { this.hoverPaints = false; }
}
