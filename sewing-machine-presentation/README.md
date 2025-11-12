# Sewing Machine Brands Presentation

A modern, interactive slideshow presentation application for showcasing 13 sewing machine brands. Built with React and Tailwind CSS, featuring full edit capabilities for customizing content and images.

## Features

### 🎨 Beautiful Design
- Modern gradient backgrounds with smooth transitions
- Professional, clean interface optimized for presentations
- Responsive design that works on all screen sizes
- Eye-catching animations and visual effects

### 📊 Slideshow Functionality
- **Welcome/Intro Slide**: Customizable company introduction
- **13 Brand Slides**: Individual slides for each sewing machine brand
- **Navigation Controls**: 
  - Previous/Next buttons
  - Slide indicator dots for quick navigation
  - Keyboard support (arrow keys)

### ✏️ Full Edit Mode
- Toggle edit mode on/off with a single button
- Edit all content without touching code
- Changes are automatically saved to browser localStorage
- Reset button to restore default content

### 🖼️ Image Management
Each slide supports:
- **Brand logos** (for brand slides)
- **Product images** (for brand slides)
- **Company logo** (for intro slide)
- Two ways to add images:
  1. Upload from your computer
  2. Paste image URL from the web

### 📝 Customizable Content
For each brand slide, you can edit:
- Brand name
- Tagline
- Description
- 3 key features/benefits
- Logo image
- Product image

For the intro slide, you can edit:
- Company name
- Tagline
- Description
- Company logo/image

### 💾 Data Persistence
- All changes are automatically saved to browser localStorage
- Your edits persist even after closing the browser
- Reset functionality to start fresh if needed

## Getting Started

### Installation

1. Navigate to the project directory:
```bash
cd sewing-machine-presentation
```

2. Install dependencies (if not already installed):
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

4. Open your browser to [http://localhost:3000](http://localhost:3000)

### Building for Production

To create a production-ready build:

```bash
npm run build
```

The optimized files will be in the `build` folder, ready to deploy to any web server.

## How to Use

### Viewing the Presentation

1. **Navigate Between Slides**:
   - Click "Next" or "Previous" buttons
   - Click on any slide indicator dot to jump to that slide
   - Use keyboard arrow keys (← →)

2. **Present Mode**:
   - Simply navigate through slides
   - Edit mode is hidden by default for clean presentation

### Editing Content

1. **Enable Edit Mode**:
   - Click the "Edit Mode" button in the top-right corner
   - The button will turn blue when active
   - "Edit Brand" or "Edit Intro Slide" buttons will appear on each slide

2. **Edit a Slide**:
   - Click the "Edit Brand" or "Edit Intro Slide" button
   - A modal form will open with all editable fields
   - Scroll within the modal to see all fields

3. **Edit Text Content**:
   - Type directly into any text field
   - Changes are shown in real-time

4. **Add Images**:
   - **Option 1 - Upload**: Click "Choose File" and select an image from your computer
   - **Option 2 - URL**: Paste an image URL in the text field below the file input
   - Supported formats: JPG, PNG, GIF, WebP, SVG

5. **Save Changes**:
   - Click "Save Changes" to apply your edits
   - Changes are immediately visible and saved to localStorage
   - Click "Cancel" to discard changes

6. **Reset All Data**:
   - Click "Reset All" button (appears in edit mode)
   - Confirms before resetting to prevent accidental data loss
   - Restores all default placeholder content

### Tips for Best Results

#### Images
- **Logo images**: Use transparent PNG files for best results (recommended size: 400x200px)
- **Product images**: Use high-quality photos (recommended size: 800x600px or larger)
- **Image URLs**: Make sure URLs are publicly accessible and end with image extensions (.jpg, .png, etc.)

#### Text Content
- **Brand names**: Keep concise (1-3 words)
- **Taglines**: Short, memorable phrases (5-10 words)
- **Descriptions**: 2-3 sentences explaining the brand's unique value
- **Features**: Clear, benefit-focused bullet points

#### Presentation Tips
- Fill in all 13 brand slides before presenting
- Test navigation before your presentation
- Use high-contrast images for better visibility
- Keep feature lists concise and scannable

## Project Structure

```
sewing-machine-presentation/
├── public/
│   └── index.html
├── src/
│   ├── App.js          # Main application component
│   ├── App.css         # Custom styles and animations
│   ├── index.js        # React entry point
│   └── index.css       # Tailwind CSS imports
├── package.json
├── tailwind.config.js  # Tailwind configuration
└── README.md
```

## Technology Stack

- **React 18**: Modern UI library
- **Tailwind CSS 3.4**: Utility-first CSS framework
- **localStorage API**: Client-side data persistence
- **Create React App**: Build tooling and development server

## Browser Compatibility

Works on all modern browsers:
- Chrome/Edge (recommended)
- Firefox
- Safari
- Opera

## Customization

### Changing Colors

The app uses a purple/indigo color scheme. To change colors, edit the Tailwind classes in `src/App.js`:

- Primary color: `indigo-600` → change to any Tailwind color
- Secondary color: `purple-600` → change to any Tailwind color
- Accent color: `pink-600` → change to any Tailwind color

### Adding More Brands

To add more than 13 brands, edit the `initialBrands` array in `src/App.js`:

```javascript
...Array.from({ length: 13 }, (_, i) => ({  // Change 13 to desired number
```

### Changing Default Content

Edit the `initialBrands` array in `src/App.js` to change default placeholder text.

## Troubleshooting

### Changes Not Saving
- Check browser console for errors
- Ensure localStorage is enabled in your browser
- Try clearing browser cache and localStorage

### Images Not Displaying
- Verify image URLs are publicly accessible
- Check image file formats (JPG, PNG, GIF, WebP, SVG)
- For uploaded images, ensure file size is reasonable (< 5MB)

### Modal Not Scrolling
- The modal should scroll automatically when content exceeds viewport height
- Try using mouse wheel or trackpad to scroll within the modal
- On touch devices, swipe up/down within the modal

## License

This project is open source and available for personal and commercial use.

## Support

For issues or questions, please check:
1. This README file
2. Browser console for error messages
3. Ensure all dependencies are installed correctly

---

**Enjoy creating your sewing machine brand presentation! 🧵✨**
