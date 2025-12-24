import { Component } from '@angular/core';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.scss']
})
export class NavbarComponent {
  showSearch = false;
  searchQuery: string = '';
  isMenuOpen = false;

  toggleMenu() {
    this.isMenuOpen = !this.isMenuOpen;
  }

  toggleSearch() {
    this.showSearch = !this.showSearch;
  }

  searchPage() {
    const text = this.searchQuery.trim().toLowerCase();

    if (!text) {
      alert('Please enter something to search.');
      return;
    }

    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    const range = document.createRange();
    let node: Node | null;

    while ((node = walker.nextNode())) {
      const value = node.nodeValue?.toLowerCase();
      const index = value ? value.indexOf(text) : -1;

      if (index !== -1) {
        const selection = window.getSelection();
        range.setStart(node, index);
        range.setEnd(node, index + text.length);
        selection?.removeAllRanges();
        selection?.addRange(range);
        window.scrollTo({
          top: range.getBoundingClientRect().top + window.scrollY - 100,
          behavior: 'smooth'
        });
        return;
      }
    }

    alert(`No matches found for "${this.searchQuery}".`);
  }
  
}


