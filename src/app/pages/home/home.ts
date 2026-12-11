import { Component } from '@angular/core';
import { SmallCard } from '../../components/small-card/small-card';
import { BigCard } from '../../components/big-card/big-card';
import { MenuTitle } from '../../components/menu-title/menu-title';
import { dataFake } from '../../data/dataFake';

@Component({
  selector: 'app-home',
  imports: [SmallCard, BigCard, MenuTitle],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  featuredArticle = dataFake.find((article) => article.id === '1');

  otherArticles = dataFake.filter((article) => article.id !== this.featuredArticle?.id);
}
