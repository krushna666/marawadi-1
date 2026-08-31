import { APP_INITIALIZER, ApplicationConfig } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideHttpClient, withInterceptors } from '@angular/common/http';

import { routes } from './app.routes';
import { authInterceptor } from './interceptors/auth.interceptor';
import { AuthService } from './services/auth.service';
import { ProfileService } from './services/profile.service';
import { InteractionService } from './services/interaction.service';

function initializeApp(auth: AuthService, profiles: ProfileService, interactions: InteractionService) {
  return async () => {
    await profiles.loadAll();
    const myProfile = await auth.restoreSession();
    if (myProfile) {
      profiles.upsertIntoCache(myProfile);
      await interactions.loadForProfile(myProfile.id);
    }
  };
}

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes),
    provideHttpClient(withInterceptors([authInterceptor])),
    {
      provide: APP_INITIALIZER,
      useFactory: initializeApp,
      deps: [AuthService, ProfileService, InteractionService],
      multi: true,
    },
  ],
};
