import { TestBed } from '@angular/core/testing';
import { Systems } from './systems';

describe('Systems', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Systems],
    }).compileComponents();
  });

  it('switches enterprise systems and resets selected blueprint node', () => {
    const fixture = TestBed.createComponent(Systems);
    const comp = fixture.componentInstance;
    fixture.detectChanges();

    expect(comp.activeIndex()).toBe(0);
    expect(comp.selectedNode()).toBe(0);

    comp.selectNode(2);
    fixture.detectChanges();
    expect(comp.selectedNode()).toBe(2);
    expect(comp.activeNode()?.detail).toBeTruthy();

    comp.select(2);
    fixture.detectChanges();
    expect(comp.activeIndex()).toBe(2);
    expect(comp.selectedNode()).toBe(0);
    expect(comp.active().id).toBe('traffic');
  });
});
