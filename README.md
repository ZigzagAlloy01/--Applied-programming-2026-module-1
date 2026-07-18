# Personal Family Dashboard

## Project Description
> This software is a responsive personal analytics center. It operates on modern client-side architectures, processing live multi-endpoint payloads and transforming raw computational states into stylized user interfaces.

### Core Framework Modules
1. **Advanced Local Weather Monitor**: Intercepts real-time environmental metrics for Ciudad Juárez using the Open-Meteo API engine.
2. **Precision Currency Converter**: An interactive currency exchange dashboard that updates exchange rates bidirectionally between Mexican Pesos (MXN) and US Dollars (USD).

---

## Technical Architecture & Requirements Alignment

### 📋 Requirements Checklist & Implementation Matrix

| Requirement | Implementation Status | Technical Description |
| :--- | :--- | :--- |
| **Display output to screen** | Complete | Injects weather components and economic data structures directly into the DOM using semantic elements. |
| **Native Array ES6 Functions** | Complete | Leverages native `.map()` array iteration routines to map extended atmospheric datasets into responsive grid elements. |
| **Recursion** | Complete | Features an asynchronous network retrieval engine (`fetchWithRetry`) that recursively cycles through connections upon communication faults. |
| **Third-Party JavaScript Library** | Complete | Integrates the **SweetAlert2** notification module via a high-performance Content Delivery Network (CDN) to manage runtime errors. |
| **Throw and Handle Exceptions** | Complete | Coordinates robust `try...catch` containment zones backed by explicit `throw new Error()` handlers for error control. |
| **DOM Structures with CSS** | Complete | Governed entirely by responsive layout rules and modern visual properties. |
| **Line Count & Comments** | Complete | Exceeds 100 lines of source code with detailed function-level documentation tags on every active definition block. |

---

## Implementation Highlights

### Code Architecture: Recursive Networking & Error Resolution
The system relies on an asynchronous recursive fallback architecture to handle data execution failures:

```javascript
/**
 * Executes a network fetch request with an automatic recursive retry mechanism.
 * @param {string} url - The target service endpoint URL.
 * @param {number} retries - The remaining retry count capacity.
 * @returns {Promise<Object>} Responding JSON dataset object.
 */
async function fetchWithRetry(url, retries = 3) {
    try {
        const response = await fetch(url);
        if (!response.ok) throw new Error('API communication link failure.');
        return await response.json();
    } catch (error) {
        if (retries > 0) {
            console.warn(`Connection anomaly detected. Re-evaluating network stack... Remaining attempts: ${retries}`);
            return await fetchWithRetry(url, retries - 1); // Recursive execution invocation
        }
        throw error;
    }
}
```

### Script Execution Dependencies
- [x] Integrate high-definition Open-Meteo coordinate tracking for Ciudad Juárez.
- [x] Configure dual-direction event mapping for interactive monetary exchange rates.
- [x] Implement robust exception throwing for invalid currency numeric bounds.
- [x] Embed external visual alert frameworks over CDN.

---

## Installation & Local Execution Instructions

To evaluate the application locally on your workstation, follow these steps:

1. Download or clone the codebase repository files containing `index.html`, `scripts/app.js`, and `styles/style.css`.
2. Ensure an active internet connection is available to stream the external currency indexes, weather readings, and CDN elements.
3. Open the `index.html` file directly inside any standard web browser.
4. *Optional:* Execute via a specialized local server utility (such as VS Code's Live Server extension) to ensure full telemetry tracking.

For an extensive conceptual deep-dive or structural guidelines regarding the markdown elements used here, see the [Basic Syntax Documentation](https://www.markdownguide.org/basic-syntax/).

---

## Project Verification Media
* **Demonstration Video**: A functional video walkthrough featuring the developer present in-frame has been recorded and posted to the designated institutional channel.
* **Repository Address**: Maintained under version control as a public repository on GitHub.