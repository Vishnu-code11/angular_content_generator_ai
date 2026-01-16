import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Product } from './product/product';
import { SummaryCard } from "./summary-card/SummaryCard";

@Component({
  selector: 'app-root',
  imports: [CommonModule, Product, SummaryCard],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('AI Content Generator');
  activeTab = 'product';
}
