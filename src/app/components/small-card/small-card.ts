import { Component, Input } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-small-card',
  imports: [RouterLink],
  templateUrl: './small-card.html',
  styleUrls: ['./small-card.css', './small-card.responsive.css'],
})
export class SmallCard {
  @Input()
  smallphotoCover: string = '/small-card-rio-negro.jpg';
  @Input()
  smallCardTitle: string = 'Teste do title do small card';
  @Input()
  id: string = '';
}
