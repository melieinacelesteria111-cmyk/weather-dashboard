# 🌤️ Weather Dashboard

A beautiful, responsive weather dashboard that fetches real-time weather data from the OpenWeatherMap API.

## ✨ Features

### Current Weather
- 🌡️ Real-time temperature and weather conditions
- 💨 Wind speed, humidity, and pressure
- 👁️ Visibility and cloudiness
- ☀️ UV index
- 🎨 Weather icons and emoji representations

### Forecasts
- 📅 5-day weather forecast
- ⏰ Hourly forecast (next 8 hours)
- 📊 Temperature trends and conditions

### Search & Navigation
- 🔍 City search with autocomplete suggestions
- 📍 Geolocation support (current location)
- 🔔 Recent searches history
- ⭐ Favorite locations saved

### User Experience
- 🌙 Dark/Light theme toggle
- 📱 Fully responsive design (mobile, tablet, desktop)
- 💾 Local storage for preferences
- ⚡ Real-time weather updates
- 🎨 Smooth animations and transitions

## 🚀 Getting Started

### Prerequisites

1. **Get an API Key**
   - Visit [OpenWeatherMap](https://openweathermap.org/api)
   - Sign up for a free account
   - Create an API key (Free tier is sufficient)

### Installation

1. **Clone the Repository**
   ```bash
   git clone https://github.com/melieinacelesteria111-cmyk/weather-dashboard.git
   cd weather-dashboard
   ```

2. **Configure API Key**
   - Open `script.js`
   - Find the line: `const API_KEY = 'YOUR_API_KEY_HERE';`
   - Replace `YOUR_API_KEY_HERE` with your OpenWeatherMap API key

3. **Open in Browser**
   - Simply open `index.html` in your web browser
   - Or deploy to GitHub Pages (see below)

### Deploy to GitHub Pages

1. **Enable GitHub Pages**
   - Go to repository Settings
   - Navigate to Pages section
   - Set Source to `main` branch and `/` (root) folder
   - Save

2. **Access Your Dashboard**
   - Visit: `https://yourusername.github.io/weather-dashboard`

## 📖 Usage

### Search for a City
1. Type a city name in the search box
2. Select from autocomplete suggestions or press Enter
3. Weather data loads instantly

### Use Geolocation
- Click the 📍 location button to automatically detect your location
- Requires browser permission

### Add to Favorites
- Click the ⭐ icon on any weather card
- Access favorites from the Favorites section
- Click a favorite to quickly view its weather

### Toggle Theme
- Click the 🌙 moon icon to switch between dark and light themes
- Preference is saved automatically

## 🛠️ Technology Stack

- **HTML5** - Structure and semantic markup
- **CSS3** - Styling with CSS Grid, Flexbox, and animations
- **JavaScript (Vanilla)** - No frameworks needed
- **OpenWeatherMap API** - Weather data source
- **Font Awesome** - Icons

## 📁 Project Structure

```
weather-dashboard/
├── index.html           # Main HTML file
├── styles.css           # Styling
├── script.js            # JavaScript logic
├── README.md            # Documentation
├── SETUP.md             # Setup guide
└── .gitignore           # Git ignore rules
```

## 🌐 API Integration

### Endpoints Used

1. **Current Weather**
   ```
   /data/2.5/weather?q={city}&units=metric&appid={API_KEY}
   ```

2. **5-Day Forecast**
   ```
   /data/2.5/forecast?lat={lat}&lon={lon}&units=metric&appid={API_KEY}
   ```

3. **Geolocation (City Search)**
   ```
   /geo/1.0/direct?q={query}&limit=5&appid={API_KEY}
   ```

4. **UV Index**
   ```
   /data/2.5/uvi?lat={lat}&lon={lon}&appid={API_KEY}
   ```

## 💾 Local Storage

The app saves the following in browser local storage:
- `currentCity` - Last searched city
- `favorites` - List of favorite locations
- `recentCities` - History of recent searches
- `theme` - User's theme preference (light/dark)

## 🎨 Customization

### Change Colors
Edit the CSS variables in `styles.css`:

```css
:root {
    --primary-color: #3b82f6;
    --secondary-color: #1e40af;
    --accent-color: #f59e0b;
    /* ... more colors ... */
}
```

### Modify Units
- Change `units=metric` to `units=imperial` in API calls for Fahrenheit
- Update temperature display accordingly

## 🐛 Troubleshooting

### "API Key not configured"
- Make sure you've added your API key to `script.js`
- Verify the key is correct from OpenWeatherMap

### City not found
- Check spelling
- Try with country code (e.g., "London, UK")
- Some small cities may not be in the database

### No data displaying
- Check browser console for errors (Press F12)
- Verify API key is valid and has quota remaining
- Check internet connection

### Geolocation not working
- Browser may be blocking location access
- Check browser permissions for the website
- Must use HTTPS for geolocation (not localhost)

## 🚀 Future Enhancements

- [ ] Air quality index (AQI)
- [ ] Radar and satellite maps
- [ ] Weather alerts and notifications
- [ ] Multiple location widgets
- [ ] Pollen forecast
- [ ] Historical weather data
- [ ] Weather comparison between cities

## 📝 License

This project is open source and available under the MIT License.

## 🙏 Credits

- Weather data: [OpenWeatherMap](https://openweathermap.org/)
- Icons: [Font Awesome](https://fontawesome.com/)
- Inspiration: Weather.com, AccuWeather

## 📞 Support

For issues or questions:
1. Check the Troubleshooting section
2. Review browser console for error messages
3. Visit [OpenWeatherMap Docs](https://openweathermap.org/api)
4. Open an issue on GitHub

## 🌍 Live Demo

Try it online: [Weather Dashboard](https://melieinacelesteria111-cmyk.github.io/weather-dashboard)

---

**Version:** 1.0.0  
**Last Updated:** June 12, 2026  
**Status:** ✅ Ready to Use