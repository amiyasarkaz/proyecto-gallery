// Desarrollado por Deivid - 14/12/2025
import { Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { ContactsComponent } from './contacts/contacts.component';
import { GalleryComponent } from './gallery/gallery.component';
import { ArtistsComponent } from './artists/artists.component';
import { PaintsComponent } from './paints/paints.component';

export const routes: Routes = [
  { path: '', component: HomeComponent, title: 'Home' },
  {
    path: 'gallery',
    component: GalleryComponent,
    title: 'Gallery',
    children: [
      { path: 'artists', component: ArtistsComponent, title: 'Artists' },
      { path: 'paints', component: PaintsComponent, title: 'Paints' },
      { path: '', pathMatch: 'full', redirectTo: 'artists' } // hijo por defecto
    ]
  },
  { path: 'contacts', component: ContactsComponent, title: 'Contacts' },
  { path: '**', redirectTo: '' }
];
