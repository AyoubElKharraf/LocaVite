import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { TranslateModule } from '@ngx-translate/core';
import { HomeComponent } from './home.component';
import { LanguageService } from '../../core/i18n/language.service';

describe('HomeComponent', () => {
  let fixture: ComponentFixture<HomeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HomeComponent, TranslateModule.forRoot()],
      providers: [
        provideRouter([]),
        {
          provide: LanguageService,
          useValue: {
            currentLang: () => 'fr',
            setLanguage: jasmine.createSpy('setLanguage'),
          },
        },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(HomeComponent);
    fixture.detectChanges();
  });

  it('presents the project with vehicle imagery and links to sign in', () => {
    const element = fixture.nativeElement as HTMLElement;
    const loginLinks = element.querySelectorAll('a[href="/login"]');
    const vehicleImages = element.querySelectorAll('img[src^="/assets/images/"]');

    expect(element.querySelector('h1')).toBeTruthy();
    expect(loginLinks.length).toBeGreaterThan(0);
    expect(vehicleImages.length).toBe(2);
  });
});
