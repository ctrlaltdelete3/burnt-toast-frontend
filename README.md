# Burnt Toast — Frontend

A recipe planner web application built with Angular 18. Users can register, log in, browse recipes by category, add new recipes (with automatic thumbnail fetching), edit and delete their own recipes, and search by title.

> This is a learning project built to get hands-on experience with Angular 18, TypeScript, RxJS, and related tooling in a short timeframe. It is intentionally not production-ready — see [Known Limitations](#known-limitations) at the bottom for a full list of what's missing or should be improved.

> **Live demo:** http://46.224.185.177/app  
> Dummy user for trying out the app: **username:** testUser1 · **password:** testUser1_Password

---

## Stack

- **Angular 18** — standalone components, signals, functional guards and interceptors
- **RxJS** — HTTP calls via `HttpClient`
- **Reactive Forms** — login and register
- **JWT** — token stored in localStorage, attached to requests via interceptor
- **Nginx** — serves the static build on the Hetzner VPS

---

## Deployment

- **Frontend:** Hetzner VPS (Ubuntu 24.04), served by Nginx at `http://46.224.185.177`
- **Backend:** Same Hetzner VPS, Spring Boot in Docker on port 8081
- **Database:** MySQL in Docker on the same VPS

---

## Known Limitations

These are known issues and missing features. They are not oversights — the goal of this project was to learn Angular 18, Spring Boot, Docker, and deployment in a short timeframe, not to build a production-ready application.

### Missing features

- **No loading indicators** — no spinner or disabled state while async requests are in progress; users can click submit multiple times
- **No toast/snackbar notifications** — errors are only logged to the console or shown inline where explicitly handled
- **No token expiration handling** — the auth interceptor does not catch 401 responses; if a token expires mid-session, the user is not redirected to login
- **No token validation on client** — `isLoggedIn()` only checks whether a token exists in localStorage, not whether it is valid or expired
- **Search missing debounce** — every keystroke triggers an API call; should use `debounceTime` from RxJS
- **Inconsistent form strategy** — `NewRecipeComponent` uses template-driven forms (`ngModel`) while `EditRecipeComponent` uses reactive forms; should be standardised

### Security concerns

- **localStorage for JWT** — tokens in localStorage are vulnerable to XSS; `httpOnly` cookies would be more secure
- **No logout confirmation** — accidental logout is possible with a single click

### Code quality

- **No unit tests** — intentionally skipped to focus on feature development and learning
- **Error handling is minimal** — most HTTP errors are caught with `console.error()` only

_And probably more bugs and issues that I haven't listed here since time spent finding them and writing them down is time I could spend fixing them._ 🤓
