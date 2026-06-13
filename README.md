# TiffinTap 🍱

TiffinTap is a modern, responsive React-based food ordering platform designed for browsing popular local restaurants, viewing detailed menus, and placing orders. The project features a fast and interactive frontend built on top of Vite and styled with a custom CSS design system.

## Features
- **Responsive Layout**: Fluid design tailored for mobile, tablet, and desktop viewports.
- **Search & Filter**: Search restaurants by name, cuisine, or specific menu items. Filter by rating (4.0+ stars), pure vegetarian, or fast delivery.
- **Interactive Menu**: View dishes categorized by veg/non-veg, with rating details, pricing, and descriptions.
- **Cart Management**: Add or remove items, update quantities directly, and calculate the subtotal, taxes (5% GST), and delivery fees.
- **Local Storage Integration**: Saves your current cart automatically to persist state across page refreshes.
- **Mock Checkout**: Address validation and payment options, concluding with a simulated order placement success animation.

## Tech Stack
- **Framework**: React (using Vite)
- **Styling**: Vanilla CSS (CSS variables, flexbox, grid, and custom keyframe animations)
- **Icons**: Emoji & SVG icons

## Getting Started

### Prerequisites
Ensure you have Node.js and npm installed on your system.

### Installation
1. Clone the repository:
   ```bash
   git clone https://github.com/terabyte24/react.git
   ```
2. Navigate to the project directory:
   ```bash
   cd react
   ```
3. Install the dependencies:
   ```bash
   npm install
   ```
4. Start the local development server:
   ```bash
   npm run dev
   ```
5. Open your browser and navigate to the local address (typically `http://localhost:5173`).

### Building for Production
To generate a production-ready build:
```bash
npm run build
```
The output files will be compiled in the `dist/` directory.
