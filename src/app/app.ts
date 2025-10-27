import { Header } from './header/header';
import { Navbar } from './navbar/navbar';
import { Footer } from './footer/footer';
import { Menu } from './menu/menu';
import { Formation } from './formation/formation';
import { Component, signal } from '@angular/core';


@Component({
  selector: 'app-root',
  imports: [Formation,Header,Navbar,Footer,Menu],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('Catologue formation');
}
