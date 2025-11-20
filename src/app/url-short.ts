import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class UrlShort {
   private apiUrl = 'https://localhost:7101/api'; // Change this

  constructor(private http: HttpClient) {}

shortenUrl(longUrl: string) {
  return this.http.post<{ shortUrl: string }>(
    `${this.apiUrl}/shorten`,
    JSON.stringify(longUrl),  // <--- important
    { headers: { "Content-Type": "application/json" } }
  );
}

  // Optional: manage localStorage for history
  getHistory() {
    return JSON.parse(localStorage.getItem('urlHistory') || '[]');
  }

  saveToHistory(urlObj: any) {
    const history = this.getHistory();
    history.unshift(urlObj);
    localStorage.setItem('urlHistory', JSON.stringify(history));
  }
}
