# Weather Information Website

A responsive web application that fetches and displays real-time weather data for any city using a public Weather API.

## Features
- Search weather by city name (click or press Enter)
- Displays temperature, condition, icon, humidity, and wind speed
- Live loading indicator and user-friendly error handling
- Responsive design for desktop and mobile screens
- Secret API key excluded from version control via `.gitignore`

## Tech Stack
- HTML5, CSS3 (Flexbox + Media Queries), Vanilla JavaScript (ES6+)
- Weather API (REST / JSON)
- AWS S3 (Static Website Hosting)

## Setup
1. Clone the repository.
2. Create a `config.js` file using `config.example.js` as a template and insert your API key.
3. Open `index.html` in a browser or deploy files to an AWS S3 bucket.
