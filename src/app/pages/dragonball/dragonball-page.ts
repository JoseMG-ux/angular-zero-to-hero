import { Character } from './../../interfaces/character.interface';
import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-dragonball',
  templateUrl: './dragonball-page.html',
  styleUrl: './dragonball-page.css',
})
export class DragonballPageComponent {
  name = signal('');
  power = signal(0);

  characters = signal<Character[]>([
    { id: 1, name: 'Goku', power: 15000 },
    // { id: 2, name: 'Vegeta', power: 7500 },
    // { id: 3, name: 'Krillin', power: 4000 },
    // { id: 4, name: 'Piccolo', power: 5000 },
    // { id: 5, name: 'Yamcha', power: 1000 },
  ]);

  addCharacter(): void {
    if (!this.name() || this.power() <= 0) {
      return;
    }

    const newCharacter: Character = {
      id: this.characters.length + 1,
      name: this.name(),
      power: this.power(),
    };

    this.characters.update((chars) => [...chars, newCharacter]);

  }
}
