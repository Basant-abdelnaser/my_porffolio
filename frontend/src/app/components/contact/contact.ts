import { Component } from '@angular/core';
import { ContactService } from '../../contact-service';

@Component({
  selector: 'app-contact',
  imports: [],
  templateUrl: './contact.html',
  styleUrl: './contact.css',
})
export class Contact {
  contactInfo: any;
  constructor(private contactService: ContactService) {}
  ngOnInit(): void {
    this.contactService.getContactInfo().subscribe((data) => {
      this.contactInfo = data[0];
      console.log(this.contactInfo);
    });
  }
}
