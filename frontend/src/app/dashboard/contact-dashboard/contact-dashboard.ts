import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ContactService } from '../../contact-service';

export interface ContactInfo {
  _id?: string;
  email: string;
  whatsapp: string;
  linkedIn: string;
  github: string;
}

@Component({
  selector: 'app-contact-dashboard',
  imports: [CommonModule, FormsModule],
  templateUrl: './contact-dashboard.html',
  styleUrl: './contact-dashboard.css',
})
export class ContactDashboard implements OnInit {
  contactInfo: ContactInfo | null = null;
  isModalOpen = false;

  formData = {
    email: '',
    whatsapp: '',
    linkedIn: '',
    github: '',
  };

  constructor(private contactService: ContactService, private cdr: ChangeDetectorRef) {}

  ngOnInit(): void {
    this.loadContactInfo();
  }

  loadContactInfo(): void {
    this.contactService.getContactInfo().subscribe({
      next: (data: any) => {
        // Handle different API response structures
        if (data.contact) {
          this.contactInfo = data.contact;
        } else if (data._id) {
          this.contactInfo = data;
        } else if (Array.isArray(data) && data.length > 0) {
          // If API returns an array, take the first item
          this.contactInfo = data[0];
        } else {
          this.contactInfo = null;
        }
        this.cdr.detectChanges();
        console.log('Contact info loaded:', this.contactInfo);
      },
      error: (error) => {
        console.error('Error loading contact info:', error);
        this.contactInfo = null;
      },
    });
  }

  openEditModal(): void {
    if (this.contactInfo) {
      this.formData = { ...this.contactInfo };
    } else {
      this.formData = {
        email: '',
        whatsapp: '',
        linkedIn: '',
        github: '',
      };
    }
    this.isModalOpen = true;
  }

  closeModal(): void {
    this.isModalOpen = false;
    this.formData = {
      email: '',
      whatsapp: '',
      linkedIn: '',
      github: '',
    };
  }

  onSubmit(): void {
    // Validation
    if (
      !this.formData.email.trim() ||
      !this.formData.whatsapp.trim() ||
      !this.formData.linkedIn.trim() ||
      !this.formData.github.trim()
    ) {
      alert('Please fill in all fields');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(this.formData.email)) {
      alert('Please enter a valid email address');
      return;
    }

    const urlRegex = /^(https?:\/\/)/;
    if (!urlRegex.test(this.formData.linkedIn) || !urlRegex.test(this.formData.github)) {
      alert('Please enter valid URLs for LinkedIn and GitHub');
      return;
    }

    const updateData = {
      email: this.formData.email.trim(),
      whatsapp: this.formData.whatsapp.trim(),
      linkedIn: this.formData.linkedIn.trim(),
      github: this.formData.github.trim(),
    };

    this.updateContactInfo(updateData);
  }

  updateContactInfo(data: Partial<ContactInfo>): void {
    if (!this.contactInfo || !this.contactInfo._id) {
      console.error('No contact info ID found — cannot update.');
      alert('Cannot update: No contact information loaded');
      return;
    }

    this.contactService.updateContactInfo(this.contactInfo._id, data).subscribe({
      next: (response: any) => {
        console.log('Contact info updated:', response);

        // Update local contact info with the response
        // Handle different response structures
        if (response.contact) {
          this.contactInfo = response.contact;
        } else if (response._id) {
          this.contactInfo = response;
        } else this.closeModal();
      },
      error: (error) => {
        console.error('Error updating contact info:', error);
        alert('Error updating contact information');
      },
    });
  }
}
