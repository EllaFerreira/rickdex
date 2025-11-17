![RickDex Banner](./public/image.png)

# RickDex

A Next.js application for browsing characters from the Rick and Morty universe. Built with TypeScript, Apollo Client, and Tailwind CSS.

## Features

- Browse Rick and Morty characters with pagination
- View detailed character information
- Responsive design with custom Rick and Morty theme
- Smooth animations and transitions
- User information persistence

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Clone the repository or navigate to the project directory

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

### Build for Production

```bash
npm run build
npm start
```

## User Information & localStorage

The application uses browser localStorage to persist user information across sessions.

### How it Works

- **First Visit**: When you first visit the app, you'll be prompted to enter your name and email
- **Storage**: Your information is saved to localStorage with the key `characterVault_userInfo`
- **Persistence**: Your data persists across page refreshes and browser sessions
- **Access Control**: You must have user info stored to access the characters page
- **Editing**: You can edit your information at any time using the "Edit Info" button in the header

### localStorage Structure

```json
{
  "name": "Your Name",
  "email": "your.email@example.com"
}
```

### Storage Functions

The app uses utility functions in `lib/storage.ts`:
- `loadUserInfo()` - Retrieves user info from localStorage
- `saveUserInfo(userInfo)` - Saves user info to localStorage
- `clearUserInfo()` - Removes user info from localStorage

### Clearing User Data

To clear your stored information:
1. Open browser DevTools (F12)
2. Go to Application/Storage tab
3. Find Local Storage
4. Delete the `characterVault_userInfo` entry

Or use the browser console:
```javascript
localStorage.removeItem('characterVault_userInfo')
```

## API

This application uses the [Rick and Morty GraphQL API](https://rickandmortyapi.com/graphql) to fetch character data.
