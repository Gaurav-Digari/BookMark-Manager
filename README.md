# B-Manage | Bookmark Manager

B-Manage is a simple, modern, and responsive bookmark management web application that allows users to save, organize, search, and manage their favourite web links in one place.

Built using HTML, CSS, and Vanilla JavaScript, the application uses browser Local Storage to store bookmarks, ensuring that saved data remains available even after refreshing or reopening the browser.

## Features

- **Add Bookmarks** – Save website links with custom titles, tags, and notes.
- **Edit Bookmarks** – Update existing bookmark details.
- **Delete Bookmarks** – Remove unwanted bookmarks.
- **Undo Delete** – Restore the most recently deleted bookmark within 7 seconds.
- **Live Search** – Search bookmarks by title, URL, tags, or notes.
- **Tag Filtering** – Organize and filter bookmarks using custom tags.
- **Sorting** – Sort bookmarks by newest or oldest first.
- **Local Storage** – Retain saved bookmarks across browser sessions.
- **Automatic Title Generation** – Generate a title from the website domain when no title is provided.
- **URL Normalization** – Automatically add the HTTPS prefix when a protocol is missing.
- **Dynamic Bookmark Counter** – Display the total number of saved or filtered bookmarks.
- **Relative Timestamps** – Display when a bookmark was saved.
- **Responsive Design** – Adapt to desktop, tablet, and mobile screens.
- **Minimal UI** – Clean interface with colourful bookmark initials and a mobile-friendly sidebar.

## Technologies Used

- HTML5
- CSS3
- Vanilla JavaScript (ES6+)
- Browser Local Storage API
- Google Fonts

## Project Structure

```text
B-Manage/
│
├── index.html      # Application structure
├── style.css       # Styling and responsive layout
├── script.js       # Application logic and functionality
└── README.md       # Project documentation
```

## JavaScript Concepts Used

- DOM Manipulation
- Event Handling
- Event Delegation
- Array Methods
- Template Literals
- Local Storage
- JSON Parsing and Stringification
- Regular Expressions
- Date and Time Handling
- Form Handling
- Dynamic Rendering
- CRUD Operations

## How It Works

1. Enter a website URL along with an optional title, tags, and notes.
2. Click **Save Bookmark** to add it to your collection.
3. Use the search bar or tag filters to find specific bookmarks.
4. Sort bookmarks according to their creation date.
5. Edit or delete bookmarks whenever required.
6. Use the Undo option to restore an accidentally deleted bookmark within the available time.

All bookmarks are stored locally in the browser without requiring a backend server or database.

## Getting Started

1. Clone or download this repository.
2. Open the project folder.
3. Open `index.html` in your browser or run it using the Live Server extension in VS Code.

No additional dependencies or installations are required.

## Future Improvements

- Dark mode support
- Import and export bookmarks
- Favourite and pinned bookmarks
- Bookmark categories and folders
- Duplicate bookmark detection
- Cloud storage and synchronization
- User authentication

## Project Objective

The objective of this project is to demonstrate practical frontend development concepts, including DOM manipulation, CRUD operations, data persistence, responsive web design, and dynamic user interfaces using Vanilla JavaScript.

---

Built with HTML, CSS, and JavaScript.
