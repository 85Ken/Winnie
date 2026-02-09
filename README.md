# Will You Be My Valentine? 💕

A beautiful, romantic, and professional Valentine's Day website that allows you to create a personalized love declaration with photos and custom messages.

## Features

✨ **Stunning Design**
- Modern, responsive layout that works on all devices
- Beautiful gradient backgrounds with pink and red color scheme
- Smooth animations and transitions throughout
- Professional typography and spacing

📸 **Photo Gallery**
- Upload and display your favorite photos with your special someone
- Easy-to-use photo management system
- Hover effects and smooth transitions
- Remove photos with one click
- Photos are saved in browser's local storage

💌 **Love Messages**
- Pre-written romantic messages to set the mood
- Add your own custom messages
- Messages are persistent and saved locally
- Beautiful card design for each message

💕 **Interactive Elements**
- Smooth navigation between sections
- Floating heart animations
- Celebratory confetti animation when responding "Yes"
- Sticky navigation bar for easy access

## Getting Started

### Open the Website

1. Navigate to the project directory
2. Open `index.html` in your web browser

That's it! No installation or build process needed.

## How to Use

### Adding Photos

1. Scroll to the "Our Moments Together" section (Gallery)
2. Click the "📸 Click to Add Photos" button or use the upload section below
3. Select one or multiple photos from your device
4. Click "Add to Gallery" button
5. Your photos will appear in the gallery
6. Hover over a photo and click the ✕ button to remove it

### Adding Custom Messages

1. Scroll to the "Love Messages" section
2. Find the "Add Your Own Message" box at the bottom
3. Type your love message in the textarea
4. Click "Add Message"
5. Your message will appear with the others
6. Click "Remove" on any custom message to delete it

### Responding to the Proposal

1. Scroll to the bottom of the page
2. Click either "YES! 💕" or "Not Yet 💭"
3. Your response will be displayed and saved
4. If you say YES, celebrate with falling heart confetti!

## Features

- **Persistent Storage**: All photos, messages, and responses are saved in your browser's local storage
- **Mobile Friendly**: Fully responsive design works great on phones, tablets, and desktops
- **No Backend Required**: Everything works locally in your browser
- **Easy to Customize**: Modify colors, messages, and styling in `styles.css`

## Customization

### Change Colors

Open `styles.css` and modify the color variables at the top:
```css
:root {
    --primary-red: #ff1744;
    --dark-red: #c41c3b;
    --light-pink: #ff69b4;
    --soft-pink: #ffc0cb;
}
```

### Add More Pre-written Messages

Edit the love messages in the HTML section between the `<section id="messages" class="messages-section">` tags in `index.html`.

### Change the Main Text

Update the text in the hero section and final section to personalize your message.

## Browser Compatibility

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## File Structure

```
valentine-website/
├── index.html          # Main HTML file
├── styles.css          # All styling and animations
├── script.js           # JavaScript functionality
├── assets/
│   ├── photos/         # Folder for reference (photos uploaded via browser)
│   └── music/          # For future music additions
└── README.md           # This file
```

## Data Storage

All user data is stored locally in your browser using localStorage:
- **valentinePhotos**: Uploaded photos (as base64)
- **customMessages**: Custom love messages
- **valentineResponse**: Your response to the proposal

**Note**: Clearing your browser's cache/history will delete the stored data.

## Future Enhancements

Potential features you can add:
- Background music (romantic playlist)
- Video messages
- Countdown timer to Valentine's Day
- Social media sharing
- Animated transitions between sections
- Dark mode theme

## Tips for Best Results

1. Use high-quality photos for the best gallery appearance
2. Write genuine, heartfelt messages
3. Test on mobile devices to ensure everything looks good
4. Share the website link with your special someone (save locally and share)
5. Take a screenshot of the "Yes" response for memories!

## Made with ❤️

Created with love and passion to help you express your feelings in the most beautiful way possible.

---

**Happy Valentine's Day!** 💕💕💕
