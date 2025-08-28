import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';
import { Component, inject } from '@angular/core';
import { Data } from '../../../@types/data';
import { SensorsService } from '../../services/sensors-service';
import { RealtimeStatus } from '../../shared/components/realtime-status/realtime-status';

@Component({
  selector: 'app-maisons',
  imports: [CommonModule, ReactiveFormsModule, RealtimeStatus],
  templateUrl: './maisons.html',
  styleUrls: ['./maisons.css']
})
export class Maisons {

}
