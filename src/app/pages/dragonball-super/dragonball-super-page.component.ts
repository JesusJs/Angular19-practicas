import { Component, inject } from '@angular/core';
import { CharacterList } from "../../components/dragonball/character-list/character-list";
import { CharacterAdd } from "../dragonball/character-add/character-add";
import { DragonballService } from '../../services/dragonball.services';

@Component({
  templateUrl: './dragonball-super-page.component.html',
  selector: 'app-dragonball-super',
  imports: [CharacterList, CharacterAdd],
})
export class DragonballSuperPageComponent {

  public dragonballService = inject(DragonballService);

}
