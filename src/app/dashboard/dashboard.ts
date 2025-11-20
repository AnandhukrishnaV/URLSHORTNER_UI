import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { UrlShort } from '../url-short';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './dashboard.html',
  styleUrls: ['./dashboard.css']
})
export class Dashboard {
  longUrl = '';
  shortUrl = '';

  constructor(private urlService: UrlShort) {}
  
  shortenUrl() {
    if (!this.longUrl.trim()) return;
    this.urlService.shortenUrl(this.longUrl).subscribe({
      next: (res: { shortUrl: string; }) => { this.shortUrl = res.shortUrl; this.longUrl = ''; },
      error: () => alert('Error shortening URL')
    });
  }
}
