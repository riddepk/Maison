import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component, inject } from '@angular/core';
import { Data } from '../../../@types/data';
import { SensorsService } from '../../services/sensors-service';
import { RealtimeStatus } from '../../shared/components/realtime-status/realtime-status';

@Component({
  selector: 'app-home',
  imports: [CommonModule, RealtimeStatus],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  private sensorsService = inject(SensorsService);

  sensorsData = this.sensorsService.data;

  constructor () {
  }

  onBtnRefresh() {
    console.log("J'ai cliqué sur le bouton refresh!");
    this.sensorsService.fetchSensorsData();
  }
}
