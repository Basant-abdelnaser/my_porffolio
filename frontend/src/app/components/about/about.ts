import { Component, OnInit } from '@angular/core';
import { AboutService } from '../../about-service';
import { CommonModule } from '@angular/common';
import { OtherService } from '../../other-service';

@Component({
  selector: 'app-about',
  imports: [CommonModule],
  templateUrl: './about.html',
  styleUrl: './about.css',
})
export class About implements OnInit {
  aboutData: any[] = [];
  abouttxt: any;
  constructor(private aboutService: AboutService, private othersService: OtherService) {}
  ngOnInit(): void {
    this.aboutService.getAboutData().subscribe((data) => {
      this.aboutData = data;
      console.log(this.aboutData);
    });
    this.othersService.uploadOtherData().subscribe((data) => {
      this.abouttxt = data[0].aboutTxt;
    });
  }
}
