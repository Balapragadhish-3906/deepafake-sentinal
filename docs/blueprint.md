# **App Name**: Deepfake Sentinel

## Core Features:

- User Authentication: Secure user authentication using Firebase Authentication with email/password and Google login. Firebase persistence ensures the user remains logged in after a refresh. Implements proper auth guards to prevent login loops.
- Media Upload: Upload images (jpg/png), videos (mp4), and audio (wav/mp3). Uploads are saved to Firebase Storage, organized by user ID.
- Deepfake Detection: Analyze uploaded media to detect deepfake content and determine whether the content is 'Likely Real' or 'Likely Deepfake'.
- Confidence Scoring: Determine the AI model's confidence percentage. Provide the score to the user as a percentage.
- Scan History: Maintain a history of past scans in Firestore, including results, dates, and media types, accessible to the user.
- Home Dashboard: Presents a home dashboard with main actions like 'Identify Image,' 'Identify Video,' and 'Identify Audio,' each linking to the upload page, which are shown only after successful login. Retain context, returning to the previous page post-login, avoiding continuous redirects using a 'tool' that records user's intended destination.
- Result Storage: After processing a media, persist result with scan and related info into the Firestore for displaying scan history to the user later

## Style Guidelines:

- Primary color: Deep, electric purple (#7952B3), drawing inspiration from a modern cybersecurity theme.
- Background color: Dark charcoal gray (#222222), complementing the dark theme and reducing eye strain.
- Accent color: Bright cyan (#00FFFF), used for interactive elements and to highlight important information.
- Body and headline font: 'Inter', a sans-serif font for a clean and modern look, readable in both headlines and body text.
- Use minimalistic, outline-style icons representing media types and actions, with the cyan accent color to highlight.
- Employ a card-based design for displaying scan results and history, ensuring a responsive and intuitive user experience.
- Subtle animations, like progress bars during uploads and fade-in effects for results, enhance the user experience without being distracting.