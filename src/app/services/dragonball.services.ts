import {effect, Injectable, signal} from '@angular/core';
import { Character } from '../interfaces/character.interface';

const loadFromLocalStorage = (): Character[] => {
  const caracters = localStorage.getItem('characters');
  return caracters ? JSON.parse(caracters) : [];
};

@Injectable({providedIn: 'root'})
export class DragonballService{

  characters = signal<Character[]>(loadFromLocalStorage());

  saveTolocalStorage = effect(() => {
    localStorage.setItem('characters', JSON.stringify(this.characters()));
  });


  addCharacter(character: Character){
    this.characters.update(
      list=> [...list, character]
    )
  }

}