import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LikeService } from '../../../core/services/like.service';

@Component({
  selector: 'app-like-panel',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './like-panel.html',
  styleUrls: ['./like-panel.css']
})
export class LikePanel {
  constructor(public likeService: LikeService) {}
}
