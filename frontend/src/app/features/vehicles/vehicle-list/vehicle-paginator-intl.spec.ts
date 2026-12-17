import { TestBed } from '@angular/core/testing';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { firstValueFrom } from 'rxjs';

import { VehiclePaginatorIntl } from './vehicle-paginator-intl';

describe('VehiclePaginatorIntl', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [TranslateModule.forRoot()],
      providers: [VehiclePaginatorIntl],
    });
  });

  it('updates paginator labels and range text when the language changes', async () => {
    const translate = TestBed.inject(TranslateService);
    translate.setTranslation(
      'ar',
      {
        VEHICLES: {
          PAGINATION: {
            ITEMS_PER_PAGE: 'المركبات في الصفحة:',
            NEXT_PAGE: 'الصفحة التالية',
            PREV_PAGE: 'الصفحة السابقة',
            FIRST_PAGE: 'الصفحة الأولى',
            LAST_PAGE: 'الصفحة الأخيرة',
            RANGE: '{{start}} – {{end}} من {{length}}',
            NO_ITEMS: 'لا توجد مركبات',
          },
        },
      },
      true,
    );
    translate.setTranslation(
      'fr',
      {
        VEHICLES: {
          PAGINATION: {
            ITEMS_PER_PAGE: 'Véhicules par page :',
            NEXT_PAGE: 'Page suivante',
            PREV_PAGE: 'Page précédente',
            FIRST_PAGE: 'Première page',
            LAST_PAGE: 'Dernière page',
            RANGE: '{{start}} – {{end}} sur {{length}}',
            NO_ITEMS: 'Aucun véhicule',
          },
        },
      },
      true,
    );

    await firstValueFrom(translate.use('ar'));
    const paginatorIntl = TestBed.inject(VehiclePaginatorIntl);

    expect(paginatorIntl.itemsPerPageLabel).toBe('المركبات في الصفحة:');
    expect(paginatorIntl.nextPageLabel).toBe('الصفحة التالية');
    expect(paginatorIntl.previousPageLabel).toBe('الصفحة السابقة');
    expect(paginatorIntl.firstPageLabel).toBe('الصفحة الأولى');
    expect(paginatorIntl.lastPageLabel).toBe('الصفحة الأخيرة');
    expect(paginatorIntl.getRangeLabel(0, 12, 8)).toBe('1 – 8 من 8');
    expect(paginatorIntl.getRangeLabel(0, 12, 0)).toBe('لا توجد مركبات');

    await firstValueFrom(translate.use('fr'));

    expect(paginatorIntl.itemsPerPageLabel).toBe('Véhicules par page :');
    expect(paginatorIntl.getRangeLabel(0, 12, 8)).toBe('1 – 8 sur 8');
  });
});
