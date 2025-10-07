import { bootstrapApplication } from '@angular/platform-browser';
import { AppComponent } from './app/app';
import { provideHttpClient } from '@angular/common/http'; // ✅ import HttpClient provider

bootstrapApplication(AppComponent, {
  providers: [
    provideHttpClient() // ✅ enable HttpClient for your app
  ]
}).catch(err => console.error(err));
