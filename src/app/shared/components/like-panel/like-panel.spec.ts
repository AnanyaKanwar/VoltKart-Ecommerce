import { ComponentFixture, TestBed } from '@angular/core/testing';
import { signal } from '@angular/core';
import { LikePanel } from './like-panel';
import { LikeService } from '../../../core/services/like.service';

describe('LikePanel', () => {
  let component: LikePanel;
  let fixture: ComponentFixture<LikePanel>;
  let likeService: any;

  beforeEach(async () => {
    likeService = {
      likedItems: signal([{ _id: '1', name: 'Headphones', price: 10 }])
    };

    await TestBed.configureTestingModule({
      imports: [LikePanel],
      providers: [{ provide: LikeService, useValue: likeService }]
    }).compileComponents();

    fixture = TestBed.createComponent(LikePanel);
    component = fixture.componentInstance;
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('exposes like service state', () => {
    expect(component.likeService.likedItems().length).toBe(1);
    expect(component.likeService.likedItems()[0].name).toBe('Headphones');
  });
});
