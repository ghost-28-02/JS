# 🌤️ Modern Weather App

A beautiful, responsive weather application built with HTML, CSS, and JavaScript that provides real-time weather information using the OpenWeatherMap API.

## ✨ Features

- **Current Weather Display**: Shows current temperature, weather description, and location
- **Detailed Weather Information**: Displays feels like temperature, humidity, wind speed, and visibility
- **5-Day Forecast**: Extended weather forecast for upcoming days
- **Geolocation Support**: Automatically detects user's location on first visit
- **City Search**: Search for weather in any city worldwide
- **Responsive Design**: Works perfectly on desktop, tablet, and mobile devices
- **Modern UI**: Beautiful glassmorphism design with smooth animations
- **Real-time Data**: Uses OpenWeatherMap API for accurate weather information

## 🚀 Getting Started

### Prerequisites
- A modern web browser
- Internet connection
- No additional software installation required

### Installation
1. Clone or download this repository
2. Open `index.html` in your web browser
3. The app will automatically load weather data for your location (if permission granted) or default to London

### API Key
The app is pre-configured with an API key for OpenWeatherMap. If you need to use your own API key:
1. Sign up at [OpenWeatherMap](https://openweathermap.org/api)
2. Get your API key
3. Replace the `API_KEY` constant in `script.js`

## 🎯 How to Use

### Automatic Location Detection
- On first visit, the app will request permission to access your location
- If granted, it will automatically display weather for your current location
- If denied, it will default to London, UK

### Search for a City
1. Type a city name in the search bar
2. Press Enter or click the search button
3. The app will display weather information for that city

### Weather Information Displayed
- **Current Weather**: Temperature, description, and weather icon
- **Location**: City name and country
- **Details**: Feels like temperature, humidity, wind speed, visibility
- **Forecast**: 5-day weather forecast with daily temperatures and conditions

## 🛠️ Technical Details

### Built With
- **HTML5**: Semantic markup structure
- **CSS3**: Modern styling with CSS Grid, Flexbox, and animations
- **JavaScript (ES6+)**: Async/await, fetch API, DOM manipulation
- **Font Awesome**: Weather and UI icons
- **Google Fonts**: Inter font family for modern typography

### API Endpoints Used
- **Geocoding API**: Convert city names to coordinates
- **OneCall API**: Get current weather and forecast data
- **Units**: Metric (Celsius, m/s, km)

### Browser Support
- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+

## 🎨 Design Features

- **Glassmorphism**: Semi-transparent cards with backdrop blur effects
- **Gradient Backgrounds**: Beautiful color transitions
- **Smooth Animations**: Hover effects and transitions
- **Responsive Grid**: Adaptive layout for all screen sizes
- **Modern Typography**: Clean, readable font choices
- **Color Scheme**: Purple-blue gradients with golden accents

## 📱 Responsive Design

The app is fully responsive and optimized for:
- **Desktop**: Full layout with side-by-side elements
- **Tablet**: Adjusted spacing and sizing
- **Mobile**: Stacked layout with touch-friendly buttons

## 🔧 Customization

### Colors
Modify the CSS variables in `styles.css` to change the color scheme:
```css
body {
    background: linear-gradient(135deg, #your-color-1 0%, #your-color-2 100%);
}
```

### Weather Icons
The app uses Font Awesome icons. You can customize the icon mapping in the `getWeatherIcon()` function in `script.js`.

### Units
The app uses metric units by default. To change to imperial units, modify the API call in `script.js`:
```javascript
&units=imperial  // for Fahrenheit, mph, etc.
```

## 🐛 Troubleshooting

### Common Issues

1. **Weather data not loading**
   - Check your internet connection
   - Verify the API key is valid
   - Check browser console for error messages

2. **Location not working**
   - Ensure location permissions are granted
   - Try refreshing the page
   - Use the search function instead

3. **City not found**
   - Check spelling of city name
   - Try using the country name as well
   - Use English city names

### Error Messages
- **"City not found"**: The searched city doesn't exist in the database
- **"Failed to load weather data"**: API request failed, try again later
- **"Something went wrong"**: General error, refresh the page

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📞 Support

If you encounter any issues or have questions:
1. Check the troubleshooting section above
2. Review the browser console for error messages
3. Ensure all files are in the same directory
4. Try opening the app in a different browser

## 🔮 Future Enhancements

Potential features for future versions:
- Hourly forecast
- Weather maps
- Multiple city comparison
- Weather alerts
- Dark/light theme toggle
- Weather history
- Export weather data

---

**Enjoy your weather app! 🌟**

