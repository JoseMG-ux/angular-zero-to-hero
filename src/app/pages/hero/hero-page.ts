import { UpperCasePipe } from '@angular/common';
import { Component, computed, signal } from '@angular/core';

@Component({
  selector: 'app-hero-page',
  templateUrl: './hero-page.html',
  styleUrls: ['./hero-page.css'],
  imports: [ UpperCasePipe ] //pipe para el name en el html
})
export class HeroPageComponent {
  name = signal('Iron Man');
  age = signal(45);

  //señal computada (Solo lectura)
  heroDescription = computed(() => {
    const description = `${this.name()} - ${this.age()}`;
    return description;
  })

  capitalizedName = computed(() => this.name().toUpperCase());

  changeHero(){
    this.name.set('Spider Man')
    this.age.set(22);
  }

  resetForm(){
    this.name.set('Iron Man')
    this.age.set(45);
  }

  changeAge(){
    this.age.set(60)
  }

}
