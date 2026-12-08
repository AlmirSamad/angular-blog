import { Component } from '@angular/core';
import { SmallCard } from '../../components/small-card/small-card';
import { BigCard } from '../../components/big-card/big-card';
import { MenuTitle } from '../../components/menu-title/menu-title';
import { MenuBar } from '../../components/menu-bar/menu-bar';

@Component({
  selector: 'app-home',
  imports: [SmallCard, BigCard, MenuTitle, MenuBar],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {}
