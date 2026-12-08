import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-small-card',
  imports: [],
  templateUrl: './small-card.html',
  styleUrls: ['./small-card.css', './small-card.responsive.css'],
})
export class SmallCard {
  @Input()
  smallphotoCover: string = '/small-card-rio-negro.jpg';
  @Input()
  smallCardTitle: string = 'Teste do title do small card';
}
