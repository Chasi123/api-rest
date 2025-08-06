import { AfterViewInit, Component, ElementRef, QueryList, ViewChild, ViewChildren } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-prueba',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './prueba.component.html',
  styleUrls: ['./prueba.component.css']
})
export class PruebaComponent implements AfterViewInit {

   @ViewChild('carousel') carousel!: ElementRef;
  @ViewChild('list') listHTML!: ElementRef;
  @ViewChild('nextBtn') nextButton!: ElementRef;
  @ViewChild('prevBtn') prevButton!: ElementRef;
  @ViewChild('backBtn') backButton!: ElementRef;

  unAcceppClick: any;

  ngAfterViewInit(): void {
    const seeMoreButtons = this.carousel.nativeElement.querySelectorAll('.seeMore');

    this.nextButton.nativeElement.onclick = () => this.showSlider('next');
    this.prevButton.nativeElement.onclick = () => this.showSlider('prev');
    this.backButton.nativeElement.onclick = () => {
      this.carousel.nativeElement.classList.remove('showDetail');
    };

    seeMoreButtons.forEach((button: HTMLElement) => {
      button.onclick = () => {
        this.carousel.nativeElement.classList.remove('next', 'prev');
        this.carousel.nativeElement.classList.add('showDetail');
      };
    });
  }

  showSlider(type: 'next' | 'prev') {
    this.nextButton.nativeElement.style.pointerEvents = 'none';
    this.prevButton.nativeElement.style.pointerEvents = 'none';

    const carouselEl = this.carousel.nativeElement;
    const listEl = this.listHTML.nativeElement;
    carouselEl.classList.remove('next', 'prev');
    const items = carouselEl.querySelectorAll('.list .item');

    if (type === 'next') {
      listEl.appendChild(items[0]);
      carouselEl.classList.add('next');
    } else {
      listEl.prepend(items[items.length - 1]);
      carouselEl.classList.add('prev');
    }

    clearTimeout(this.unAcceppClick);
    this.unAcceppClick = setTimeout(() => {
      this.nextButton.nativeElement.style.pointerEvents = 'auto';
      this.prevButton.nativeElement.style.pointerEvents = 'auto';
    }, 2000);
  }
}