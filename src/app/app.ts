import { Component, inject } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';
import { DataService } from './data.service';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive, FormsModule],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App {
  dataService = inject(DataService);
  showNewBoardModal = false;
  newBoardName = '';
  newBoardImage = '';

  createNewBoard() {
    if (!this.newBoardName.trim()) return;
    this.dataService.addBoard({
      id: 'b' + Date.now(),
      name: this.newBoardName,
      backgroundImage: this.newBoardImage || 'https://images.unsplash.com/photo-1518655048521-f130df041f66?q=80&w=2000&auto=format&fit=crop',
      columns: [
        { id: 'c1_' + Date.now(), name: 'Por hacer', tasks: [] },
        { id: 'c2_' + Date.now(), name: 'En proceso', tasks: [] },
        { id: 'c3_' + Date.now(), name: 'Realizado', tasks: [] }
      ]
    });
    this.showNewBoardModal = false;
    this.newBoardName = '';
    this.newBoardImage = '';
  }
}
