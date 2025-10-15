# 📚 Project Library

A modern, responsive web application for browsing and exploring a collection of books with advanced filtering and search capabilities.

![Project Library](https://img.shields.io/badge/Project-Library-blue)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)

## ✨ Features

### 🔍 Advanced Search & Filtering
- **Real-time Search**: Search by title, author, or description
- **Genre Filtering**: Filter books by specific genres (Fiction, Fantasy, Science Fiction, etc.)
- **Time Period Filter**: Filter by century (19th, 20th, 21st)
- **Multiple Sorting Options**: Sort by title, publication year, or rating

### 📱 User Experience
- **Responsive Design**: Works perfectly on desktop, tablet, and mobile devices
- **Interactive UI**: Hover effects and smooth transitions
- **Visual Ratings**: Star-based rating system
- **Book Statistics**: Real-time display of filtered results
- **Image Placeholders**: Elegant fallbacks for missing book covers

### 🎨 Modern Design
- Clean, card-based layout
- Gradient headers with book-themed background
- Professional typography
- Color-coded genres and metadata

## 🚀 Quick Start

### Prerequisites
- A modern web browser (Chrome, Firefox, Safari, Edge)
- No additional dependencies required!

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/Looziolooz/library.git
   cd library
   ```

2. **Open the project**
   - Simply open `index.html` in your web browser
   - Or use a local server for better performance:
     ```bash
     # Using Python 3
     python -m http.server 8000
     
     # Using Node.js (if you have http-server installed)
     npx http-server
     
     # Using PHP
     php -S localhost:8000
     ```

3. **Start exploring!**
   - The library will load with all books displayed
   - Use the search bar and filters to find specific books

## 📖 How to Use

### Searching for Books
1. **Text Search**: Type in the search bar to find books by title, author, or description
2. **Genre Filter**: Select a specific genre from the dropdown
3. **Time Period**: Choose books from specific centuries
4. **Sorting**: Order results by title, year, or rating

### Book Information
Each book card displays:
- 📖 Book title and author
- 📅 Publication year
- 🏷️ Genre tag
- ⭐ Star rating (1-5)
- 📝 Book description
- 🖼️ Book cover image

## 🛠️ Technologies Used

- **HTML5**: Semantic structure and accessibility
- **CSS3**: Modern styling with Flexbox and Grid
- **JavaScript**: Dynamic filtering and interactive features
- **Local Assets**: Custom book cover images

## 📁 Project Structure

```
library/
├── index.html          # Main HTML file
├── README.md           # Project documentation
└── assets/             # Local book cover images
    ├── 1984.jpg
    ├── harry-potter-and-the-sorcerer.jpg
    ├── moby-dick.jpg
    ├── pride-and-prejudice.jpg
    ├── the-chronicles-of-narnia.jpg
    ├── the-great-gatsby.jpg
    ├── the-hobbit.jpg
    ├── the-lord-of-the-rings.jpg
    ├── to-kill-a-mockingbird.jpg
    └── unknown.jpg
```

## 📚 Book Collection

The library includes 18 classic and modern books across various genres:

### Fiction
- The Great Gatsby
- To Kill a Mockingbird
- Pride and Prejudice
- The Catcher in the Rye
- The Alchemist

### Fantasy
- The Hobbit
- Harry Potter and the Sorcerer's Stone
- The Lord of the Rings
- The Chronicles of Narnia

### Science Fiction
- 1984
- The Hunger Games
- The Hitchhiker's Guide to the Galaxy

### Mystery & Horror
- The Da Vinci Code
- The Girl with the Dragon Tattoo
- The Shining

### Dystopian & Adventure
- The Road
- The Giver
- Moby-Dick

## 🔧 Customization

### Adding New Books
To add new books to the collection, simply extend the `books` array in the JavaScript:

```javascript
const newBook = {
  title: 'Your Book Title',
  author: 'Author Name',
  year: 2024,
  genre: 'Genre',
  rating: 4.5,
  description: 'Book description...',
  image: 'assets/your-image.jpg'
};

books.push(newBook);
```

### Styling Modifications
- Modify CSS variables in the `<style>` section
- Update color schemes by changing the gradient values
- Adjust card sizes by modifying grid template columns

### Adding New Filters
1. Add new `<select>` element to the filters section
2. Update the `applyFilters()` function to handle the new filter
3. Add corresponding event listener

## 🌟 Future Enhancements

Potential features for future versions:
- [ ] Book favoriting system
- [ ] Reading progress tracking
- [ ] User reviews and comments
- [ ] Book recommendations
- [ ] Dark mode toggle
- [ ] Export reading list
- [ ] Social sharing features
- [ ] Advanced search operators

## 🤝 Contributing

Contributions are welcome! Here's how you can help:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

### Areas for Contribution
- Adding new book collections
- Improving responsive design
- Enhancing accessibility
- Optimizing performance
- Adding new filter options

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 👨‍💻 Author

**Looziolooz**
- GitHub: [@Looziolooz](https://github.com/Looziolooz)
- Project: [Library](https://github.com/Looziolooz/library)

## 🙏 Acknowledgments

- Book covers from local assets
- Inspired by modern library management systems
- Built with pure HTML, CSS, and JavaScript

---

**⭐ If you find this project helpful, please give it a star on GitHub!**

---

<div align="center">

### 📬 Connect with Me

[![GitHub](https://img.shields.io/badge/GitHub-Looziolooz-181717?logo=github)](https://github.com/Looziolooz)
[![Project](https://img.shields.io/badge/🔗-Project%20Library-6A11CB)](https://github.com/Looziolooz/library)

*Happy Reading! 📖✨*

</div>