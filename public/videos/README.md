# Adding Your Video Background

To use your own video as the background for the landing page:

1. Place your video file in the `public/videos/` folder
2. Your video file has been copied to this folder as `background.mp4` and is currently being used in the implementation.
3. Recommended video specifications:
   - Format: MP4 (H.264 codec for maximum browser compatibility)
   - Resolution: 1920x1080 or higher
   - Duration: 10-30 seconds (loops automatically)
   - File size: Keep reasonably small for fast loading
   - Aspect ratio: 16:9 for best fit

4. If you name your video file differently, update the source in `src/App.js`:
   ```jsx
   <source src="/videos/YOUR_VIDEO_FILENAME.mp4" type="video/mp4" />
   ```

5. You can adjust the video opacity in `src/App.css` by changing the opacity value in the `.video-background` class:
   ```css
   opacity: 0.7; /* Adjust this value to control video transparency */
   ```