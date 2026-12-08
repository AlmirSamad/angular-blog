import { Component, Input } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-big-card',
  imports: [RouterLink],
  templateUrl: './big-card.html',
  styleUrls: ['./big-card.css', './big-card.responsive.css'],
})
export class BigCard {
  @Input()
  id: string = '';
  @Input()
  photoCover: string = '';
  @Input()
  cardTitle: string = ' ';
  @Input()
  cardDescription: string = '';
}
