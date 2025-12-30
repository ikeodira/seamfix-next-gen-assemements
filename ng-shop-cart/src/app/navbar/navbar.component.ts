import { Component, Input, Output, EventEmitter } from '@angular/core';
import { SearchInputComponent } from '../search-input/search-input.component';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [SearchInputComponent],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.css'
})
export class NavbarComponent {
  @Input() cartCount: number = 0;
  @Output() searchQuery = new EventEmitter<string>();

  onSearch(query: string) {
    this.searchQuery.emit(query);
  }
}
