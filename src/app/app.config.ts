import { ApplicationConfig, provideZoneChangeDetection } from '@angular/core';
import { provideHttpClient } from '@angular/common/http'; 
  
export const appConfig: ApplicationConfig = { 
  providers: [ 
    provideHttpClient(),   // <-- indispensable pour les appels HTTP 
    // ... vos autres providers (router, etc.) 
  ], 
}; 
