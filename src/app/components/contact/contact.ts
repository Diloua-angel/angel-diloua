import { Component, inject, signal } from '@angular/core'; 
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms'; 
import { ContactService } from '../../services/contact.service'; 
  
@Component({ 
  selector: 'app-contact', 
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule], 
  templateUrl: './contact.html', 
  styleUrls: ['./contact.css'], 
}) 
export class Contact { 
  private fb = inject(FormBuilder); 
  private contact = inject(ContactService); 
  status = signal<'idle' | 'sending' | 'ok' | 'error'>('idle'); 
  errorMessage = signal<string | null>(null);
  
  form = this.fb.group({ 
    name: ['', Validators.required], 
    email: ['', [Validators.required, Validators.email]], 
    message: ['', Validators.required], 
       website: [''],   // honeypot anti-robot 
  }); 
  
  submit() { 
    if (this.form.invalid) return; 
    this.status.set('sending'); 
    this.errorMessage.set(null);
    this.contact.send(this.form.getRawValue() as any).subscribe({ 
      next: () => { this.status.set('ok'); this.form.reset(); }, 
      error: (err: any) => {
        // Essayer d'extraire un message utile depuis la réponse
        const msg = err?.error?.error || err?.message || 'Une erreur est survenue.';
        this.errorMessage.set(msg);
        this.status.set('error');
      }, 
    }); 
  } 
} 