import { UpperCasePipe } from "@angular/common";
import { ChangeDetectionStrategy, Component, computed, signal } from "@angular/core";

@Component({
  imports: [UpperCasePipe],
  selector: 'app-hero',
  templateUrl: './hero-page.component.html',
  
  changeDetection: ChangeDetectionStrategy.OnPush,
})

export class HeroPageComponent
{

    name = signal('Ironman');
    age = signal(45);

    heroDescription = computed(()=> {
        const description = `${this.name()} - ${this.age()} `;
        return description;
    });

    capitalizeName = computed( () => {
        return this.name().toUpperCase() ;
    });

    changeHero() {
        this.name.set('Spiderman');
        this.age.set(22);
    }

    resetForm() {
        this.name.set('Ironman');
        this.age.set(45);
    }

    changeAge() {
        this.age.update(current => current = 60);
    }
}