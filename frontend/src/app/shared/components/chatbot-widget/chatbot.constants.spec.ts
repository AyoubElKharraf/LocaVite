import { TestBed } from '@angular/core/testing';
import { TranslateModule, TranslateService } from '@ngx-translate/core';

import { setupChatbotFallbackTranslations } from './chatbot.constants';

describe('setupChatbotFallbackTranslations', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [TranslateModule.forRoot()],
    });
  });

  it('does not mark unloaded languages as already translated', () => {
    const translate = TestBed.inject(TranslateService);
    translate.setTranslation('fr', { CHATBOT: { TITLE: 'Assistant local' } });

    setupChatbotFallbackTranslations(translate);

    expect(translate.translations['fr']).toBeTruthy();
    expect(translate.translations['ar']).toBeUndefined();
    expect(translate.translations['en']).toBeUndefined();
  });
});
