# Tarea 7 - Tabs, Guard y Home Screen (Clean Architecture)

src/app/
  shared/guards/auth.guard.ts        -> Guard (bloquea tabs/* sin sesión)
  shared/domain/models/              -> interfaces (User, Account, Movement, Auth)
  shared/infrastructure/             -> servicios HTTP (auth, user, account)
  shared/interceptors/               -> interceptor con Bearer token
  tabs/tabs.routes.ts                -> tabs/home, tabs/branches, tabs/profile
  tabs/tabs.page.ts                  -> 3 tabs: Home, Sucursales, Perfil
  home/      (domain, infrastructure, presentation/home-page)
  branches/  (domain, infrastructure, presentation/branches-page)
  profile/   (domain, presentation/profile-page)
  auth/      (login)

Probar:  npm install  ->  npm start  ->  http://localhost:4200
Android: npm run build  ->  npx cap sync android  ->  npx cap open android
