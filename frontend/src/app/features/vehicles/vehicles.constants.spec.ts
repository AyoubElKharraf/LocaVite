import { TestBed } from '@angular/core/testing';
import { TranslateModule, TranslateService } from '@ngx-translate/core';

import { setupFallbackTranslations } from './vehicles.constants';

describe('setupFallbackTranslations', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [TranslateModule.forRoot({ defaultLanguage: 'ar' })],
    });
  });

  it('does not override the configured default language during app startup', () => {
    const translate = TestBed.inject(TranslateService);
    spyOn(translate, 'use').and.callThrough();

    setupFallbackTranslations(translate);

    expect(translate.use).not.toHaveBeenCalled();
  });
});
