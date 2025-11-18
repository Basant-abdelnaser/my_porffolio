import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { OtherService } from '../../other-service';

export interface ProfileDate {
  _id?: string;
  personalImg: string;
  homeTxt: string;
  aboutTxt: string;
  job: string;
}
@Component({
  selector: 'app-home-dashboard',
  imports: [CommonModule, FormsModule],
  templateUrl: './home-dashboard.html',
  styleUrl: './home-dashboard.css',
})
export class HomeDashboard implements OnInit {
  profileDate: any | null = null;
  isEditMode = false;
  imagePreview: string | null = null;
  selectedFile: File | null = null;

  formData: ProfileDate = {
    personalImg: '',
    homeTxt: '',
    aboutTxt: '',
    job: '',
  };

  constructor(private othersService: OtherService, private cdr: ChangeDetectorRef) {}

  ngOnInit(): void {
    this.loadProfileData();
  }

  loadProfileData(): void {
    this.othersService.uploadOtherData().subscribe({
      next: (data) => {
        if (data && data.length > 0) {
          this.profileDate = { ...data[0] }; // Create new object reference
          console.log('Profile data loaded:', this.profileDate);

          // Force image refresh by adding timestamp to URL
          if (this.profileDate.personalImg) {
            this.profileDate.personalImg = this.profileDate.personalImg + '?t=' + Date.now();
          }
        }
        this.cdr.detectChanges();
      },
      error: (error) => {
        console.error('Error loading profile data:', error);
        this.profileDate = null;
      },
    });
  }
  openEditMode(): void {
    this.isEditMode = true;
    if (this.profileDate) {
      this.formData = { ...this.profileDate };
      this.imagePreview = this.profileDate.personalImg;
    }
  }

  cancelEdit(): void {
    this.isEditMode = false;
    this.imagePreview = null;
    this.selectedFile = null;
    this.formData = {
      personalImg: '',
      homeTxt: '',
      aboutTxt: '',
      job: '',
    };
  }

  onFileSelected(event: any): void {
    const file = event.target.files[0];
    console.log('File selected:', file);

    if (file) {
      this.selectedFile = file;
      console.log('File type:', file.type);
      console.log('File size:', file.size);

      const reader = new FileReader();
      reader.onload = () => {
        this.imagePreview = reader.result as string;
        console.log('Image preview set');
        this.cdr.detectChanges();
      };
      reader.readAsDataURL(file);
    } else {
      console.log('No file selected');
    }
  }
  removeImage(): void {
    this.imagePreview = null;
    this.selectedFile = null;
    this.formData.personalImg = '';
  }

  onSubmit() {
    if (!this.profileDate || !this.profileDate._id) return;

    const formDataToSend = new FormData();

    // Add text fields
    formDataToSend.append('homeTxt', this.formData.homeTxt);
    formDataToSend.append('aboutTxt', this.formData.aboutTxt);
    formDataToSend.append('job', this.formData?.job);

    // Add the file only if selected
    if (this.selectedFile) {
      console.log('selectedd file to add', this.selectedFile);
      formDataToSend.append('personalImg', this.selectedFile);
    }
    console.log('form data to send', formDataToSend.getAll);
    this.othersService.updateOtherData(this.profileDate._id, formDataToSend).subscribe({
      next: (res) => {
        console.log('Update successful:', res);
        this.profileDate = { ...res };
        this.cancelEdit();
        this.cdr.detectChanges();
        alert('Profile updated successfully!');
      },
      error: (err) => {
        console.error('Update error:', err);
        alert('Error updating profile');
      },
    });
  }
}
