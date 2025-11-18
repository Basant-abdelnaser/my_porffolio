import { Component, OnInit } from '@angular/core';
import { OtherService } from '../../other-service';

@Component({
  selector: 'app-home',
  imports: [],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home implements OnInit {
  myData: any;
  constructor(private otherService: OtherService) {}

  ngOnInit(): void {
    this.otherService.uploadOtherData().subscribe((data) => {
      this.myData = data[0];
      console.log(this.myData);
    });
  }
}
