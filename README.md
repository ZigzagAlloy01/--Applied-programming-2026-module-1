# Overview

This software is a responsive personal analytics center that operates on modern client-side architectures. It process live multi-endpoint payloads and transforms raw computational states into stylized user interfaces that provide a weather forecast for Juarez, Chihuahua, Mexico, and a MXN - USD conversion system.

[Software Demo Video](https://youtu.be/r7RnFyig-2M)
[GitHubPage](https://zigzagalloy01.github.io/--Family_dashboard_weatherforecast_usdmxncurrency/)

# Development Environment
The present software was produced using Visual Studio Code (VS Code) as the only and primary Integrated Development Environment (IDE), and its native IntelliSense was used for syntax validation. Local testing and DOM rendering evaluation were conducted using the VS Code extension Live Server and the Browser Developer Tools of Google Chrome, both of which helped to do real-time state changes and debug. DOM node injection and the payload of the REST API HTTP requests were evaluated with the same tools.

The core web technologies of this application are:
- Vanilla JavaScript(ECMAScript 2015+ / ES6+).
- HTML5 (HyperText Markup Language).
- CSS3 (Cascading Style Sheets).

The functions of the app are entirely written in native JavaScript, and front-end frameworks like React or Vue were ommited to eliminate dependency bloat. The program uses ES6+ paradigms, including async/await syntax for non-blockling asynchronous event loops, and promise-based network resolution. Template literals for dynamic HTML string interpolation and array functions were also included. Semantic elements like header, main, footer, article, section and div were used to reach a proper DOM scaffolding for JavaScript injection. IDs and classes were added to the HTML and to the dynamic HTML for the same purpose. The visual interface uses CSS custom properties, or :root variables, for scalable theme management and style implementation. Flexbox and CSS Grid were used for responsive viewport adaptation, and the application is perfectly responsive from 320px and beyond. 

The sole external graphical library used in this application is SweetAlert2 v11, and was exclusively utilized within the try...catch exception handling blocks to deploy non-blocking, visually cohesive modal dialogues when network timeouts or errors occur.

The system interfaces directly with two external endpoints: Open-Meteo API and ExchangeRate API. Open-Meteo was used to retrieve meteorological data arrays, and ExchangeRate for fetching real-time fiat currency float rates to convert MXN to USD.

Overall, the app injects weather components and economic data structures directly into the DOM using semantic elements. Leverages native .map() array iteration routines to map extended atmospheric datasets into responsive grid elements. Features an asynchronous network retrieval engine (fetchWithRetry) that recursively cycles through connections upon communication faults. Integrates the SweetAlert2 notification module via a high-performance Content Delivery Network (CDN) to manage runtime errors. Coordinates robust try...catch containment zones backed by explicit throw new Error() handlers for error control. It is governed entirely by responsive layout rules and modern visual properties. And exceeds 100 lines of source code with detailed function-level documentation tags on every active definition block.

# Useful Websites

- [Youtube](https://www.youtube.com/watch?v=GARsvcSdtj8&list=PLSCiNE9DUnEIOnCjDPTIdhR-4Ztr5dX_0)
- [OpenMeteo](https://open-meteo.com/)
- [ExchangeRateAPI](https://www.exchangerate-api.com/docs/free)
- [W3Schools](https://www.w3schools.com/js/default.asp)

# Future Work

- I could add conversion from MXN to euro and to pound sterling, and not just to USD.
- I could add a heat map of the northern states of Mexico, which would require a third API.
- I could add a system for the user to be able to switch the city from where the forecast is being obtained.
