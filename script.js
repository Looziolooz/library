const books = [
      {
        title: 'The Great Gatsby',
        author: 'F. Scott Fitzgerald',
        year: 1925,
        genre: 'Fiction',
        rating: 4.2,
        description: 'A classic novel set in the Roaring Twenties, it explores themes of wealth, love, and the American Dream through the enigmatic Jay Gatsby.',
        image: 'https://images.pexels.com/photos/1370298/pexels-photo-1370298.jpeg?auto=compress&cs=tinysrgb&w=600'
      },
      {
        title: 'To Kill a Mockingbird',
        author: 'Harper Lee',
        year: 1960,
        genre: 'Fiction',
        rating: 4.5,
        description: 'Set in the American South, this novel tackles issues of racism and injustice through the eyes of young Scout Finch.',
        image: 'https://images.pexels.com/photos/1370295/pexels-photo-1370295.jpeg?auto=compress&cs=tinysrgb&w=600'
      },
      {
        title: '1984',
        author: 'George Orwell',
        year: 1949,
        genre: 'Science Fiction',
        rating: 4.4,
        description: 'A dystopian classic that explores totalitarianism and the consequences of a surveillance state in a bleak future.',
        image: 'https://images.pexels.com/photos/1370296/pexels-photo-1370296.jpeg?auto=compress&cs=tinysrgb&w=600'
      },
      {
        title: 'Pride and Prejudice',
        author: 'Jane Austen',
        year: 1813,
        genre: 'Fiction',
        rating: 4.25,
        description: 'A timeless romance novel that examines societal expectations and the misunderstandings that can arise from pride and prejudice.',
        image: 'https://images.pexels.com/photos/1370297/pexels-photo-1370297.jpeg?auto=compress&cs=tinysrgb&w=600'
      },
      {
        title: 'The Catcher in the Rye',
        author: 'J.D. Salinger',
        year: 1951,
        genre: 'Fiction',
        rating: 4,
        description: 'Narrated by the teenage Holden Caulfield, the novel explores themes of alienation and the search for authenticity.',
        image: 'https://images.pexels.com/photos/1370299/pexels-photo-1370299.jpeg?auto=compress&cs=tinysrgb&w=600'
      },
      {
        title: 'The Hobbit',
        author: 'J.R.R. Tolkien',
        year: 1937,
        genre: 'Fantasy',
        rating: 4.6,
        description: 'A fantasy adventure novel that follows Bilbo Baggins on a quest to help a group of dwarves reclaim their homeland from a dragon.',
        image: 'https://images.pexels.com/photos/1275235/pexels-photo-1275235.jpeg?auto=compress&cs=tinysrgb&w=600'
      },
      {
        title: "Harry Potter and the Sorcerer's Stone",
        author: 'J.K. Rowling',
        year: 1997,
        genre: 'Fantasy',
        rating: 4.7,
        description: 'The first book in the beloved Harry Potter series, it introduces readers to the magical world of Hogwarts and the young wizard Harry Potter.',
        image: 'https://images.pexels.com/photos/1261731/pexels-photo-1261731.jpeg?auto=compress&cs=tinysrgb&w=600'
      },
      {
        title: 'Moby-Dick',
        author: 'Herman Melville',
        year: 1851,
        genre: 'Adventure',
        rating: 4.1,
        description: 'An epic tale of obsession, revenge, and the relentless pursuit of the great white whale, Moby Dick.',
        image: 'https://images.pexels.com/photos/1370300/pexels-photo-1370300.jpeg?auto=compress&cs=tinysrgb&w=600'
      },
      {
        title: 'The Lord of the Rings: The Fellowship of the Ring',
        author: 'J.R.R. Tolkien',
        year: 1954,
        genre: 'Fantasy',
        rating: 4.55,
        description: 'The first volume of the epic fantasy trilogy follows Frodo Baggins and the Fellowship on their quest to destroy the One Ring.',
        image: 'https://images.pexels.com/photos/1275234/pexels-photo-1275234.jpeg?auto=compress&cs=tinysrgb&w=600'
      },
      {
        title: 'The Shining',
        author: 'Stephen King',
        year: 1977,
        genre: 'Horror',
        rating: 4.3,
        description: "A psychological horror novel that tells the story of the Torrance family's terrifying experiences at the haunted Overlook Hotel.",
        image: 'https://images.pexels.com/photos/1370301/pexels-photo-1370301.jpeg?auto=compress&cs=tinysrgb&w=600'
      },
      {
        title: 'The Chronicles of Narnia: The Lion, the Witch and the Wardrobe',
        author: 'C.S. Lewis',
        year: 1950,
        genre: 'Fantasy',
        rating: 4.15,
        description: 'The first book in the Chronicles of Narnia series, it follows the adventures of children who discover the magical land of Narnia.',
        image: 'https://images.pexels.com/photos/1275236/pexels-photo-1275236.jpeg?auto=compress&cs=tinysrgb&w=600'
      },
      {
        title: 'The Da Vinci Code',
        author: 'Dan Brown',
        year: 2003,
        genre: 'Mystery',
        rating: 3.8,
        description: 'A gripping mystery thriller that follows Harvard symbologist Robert Langdon as he unravels the secrets of the Da Vinci Code.',
        image: 'https://images.pexels.com/photos/1370302/pexels-photo-1370302.jpeg?auto=compress&cs=tinysrgb&w=600'
      },
      {
        title: 'The Alchemist',
        author: 'Paulo Coelho',
        year: 1988,
        genre: 'Fiction',
        rating: 4.25,
        description: 'A philosophical novel that tells the story of Santiago, a shepherd boy, on his quest to discover his personal legend.',
        image: 'https://images.pexels.com/photos/1370303/pexels-photo-1370303.jpeg?auto=compress&cs=tinysrgb&w=600'
      },
      {
        title: 'The Hunger Games',
        author: 'Suzanne Collins',
        year: 2008,
        genre: 'Science Fiction',
        rating: 4.3,
        description: "In a dystopian future, Katniss Everdeen becomes a symbol of rebellion when she volunteers to take her sister's place in the brutal Hunger Games.",
        image: 'https://images.pexels.com/photos/1370304/pexels-photo-1370304.jpeg?auto=compress&cs=tinysrgb&w=600'
      },
      {
        title: 'The Girl with the Dragon Tattoo',
        author: 'Stieg Larsson',
        year: 2005,
        genre: 'Mystery',
        rating: 4.1,
        description: 'A gripping mystery novel featuring investigative journalist Mikael Blomkvist and the enigmatic hacker Lisbeth Salander.',
        image: 'https://images.pexels.com/photos/1370305/pexels-photo-1370305.jpeg?auto=compress&cs=tinysrgb&w=600'
      },
      {
        title: 'The Road',
        author: 'Cormac McCarthy',
        year: 2006,
        genre: 'Dystopian',
        rating: 4,
        description: "Set in a post-apocalyptic world, it follows a father and son's harrowing journey to survive and find safety.",
        image: 'https://images.pexels.com/photos/1370306/pexels-photo-1370306.jpeg?auto=compress&cs=tinysrgb&w=600'
      },
      {
        title: "The Hitchhiker's Guide to the Galaxy",
        author: 'Douglas Adams',
        year: 1979,
        genre: 'Science Fiction',
        rating: 4.35,
        description: "A comedic science fiction series that follows the misadventures of Arthur Dent after Earth's destruction.",
        image: 'https://images.pexels.com/photos/1370307/pexels-photo-1370307.jpeg?auto=compress&cs=tinysrgb&w=600'
      },
      {
        title: 'The Giver',
        author: 'Lois Lowry',
        year: 1993,
        genre: 'Dystopian',
        rating: 4.12,
        description: 'A dystopian novel set in a seemingly perfect society where young Jonas discovers the dark truth beneath the surface.',
        image: 'https://images.pexels.com/photos/1370308/pexels-photo-1370308.jpeg?auto=compress&cs=tinysrgb&w=600'
      }
    ];

    // DOM elements
    const booksContainer = document.getElementById('books-container');
    const searchInput = document.getElementById('search');
    const genreFilter = document.getElementById('genre-filter');
    const yearFilter = document.getElementById('year-filter');
    const sortSelect = document.getElementById('sort');
    const bookCount = document.getElementById('book-count');

    // Initialize the library
    function initLibrary() {
      displayBooks(books);
      updateBookCount(books.length, books.length);
      
      // Add event listeners
      searchInput.addEventListener('input', handleSearch);
      genreFilter.addEventListener('change', applyFilters);
      yearFilter.addEventListener('change', applyFilters);
      sortSelect.addEventListener('change', applyFilters);
    }

    // Display books in the grid
    function displayBooks(booksArray) {
      booksContainer.innerHTML = '';
      
      if (booksArray.length === 0) {
        booksContainer.innerHTML = '<p class="no-results">No books found matching your criteria.</p>';
        return;
      }
      
      booksArray.forEach(book => {
        const bookCard = createBookCard(book);
        booksContainer.appendChild(bookCard);
      });
    }

    // Create a book card element
    function createBookCard(book) {
      const card = document.createElement('div');
      card.className = 'book-card';
      
      // Generate star rating
      const stars = generateStars(book.rating);
      
      card.innerHTML = `
        <div class="book-image">
          <img src="${book.image}" alt="${book.title}" onerror="this.src='data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjZjBmMGYwIi8+PHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtZmFtaWx5PSJBcmlhbCwgc2Fucy1zZXJpZiIgZm9udC1zaXplPSIxNCIgZmlsbD0iIzk5OSIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZHk9Ii4zZW0iPkJvb2sgQ292ZXI8L3RleHQ+PC9zdmc+'">
        </div>
        <div class="book-info">
          <h3 class="book-title">${book.title}</h3>
          <p class="book-author">by ${book.author}</p>
          <div class="book-meta">
            <span class="book-year">${book.year}</span>
            <span class="book-genre">${book.genre}</span>
          </div>
          <div class="book-rating">
            <span class="stars">${stars}</span>
            <span class="rating-value">${book.rating}/5</span>
          </div>
          <p class="book-description">${book.description}</p>
        </div>
      `;
      
      return card;
    }

    // Generate star rating HTML
    function generateStars(rating) {
      const fullStars = Math.floor(rating);
      const halfStar = rating % 1 >= 0.5;
      const emptyStars = 5 - fullStars - (halfStar ? 1 : 0);
      
      let starsHTML = '';
      
      // Full stars
      for (let i = 0; i < fullStars; i++) {
        starsHTML += '★';
      }
      
      // Half star
      if (halfStar) {
        starsHTML += '☆';
      }
      
      // Empty stars
      for (let i = 0; i < emptyStars; i++) {
        starsHTML += '☆';
      }
      
      return starsHTML;
    }

    // Handle search input
    function handleSearch() {
      applyFilters();
    }

    // Apply all filters and sorting
    function applyFilters() {
      let filteredBooks = [...books];
      
      // Apply search filter
      const searchTerm = searchInput.value.toLowerCase();
      if (searchTerm) {
        filteredBooks = filteredBooks.filter(book => 
          book.title.toLowerCase().includes(searchTerm) ||
          book.author.toLowerCase().includes(searchTerm) ||
          book.description.toLowerCase().includes(searchTerm)
        );
      }
      
      // Apply genre filter
      const genreValue = genreFilter.value;
      if (genreValue !== 'all') {
        filteredBooks = filteredBooks.filter(book => book.genre === genreValue);
      }
      
      // Apply year filter
      const yearValue = yearFilter.value;
      if (yearValue !== 'all') {
        const currentYear = new Date().getFullYear();
        let startYear, endYear;
        
        switch(yearValue) {
          case '21st':
            startYear = 2001;
            endYear = currentYear;
            break;
          case '20th':
            startYear = 1901;
            endYear = 2000;
            break;
          case '19th':
            startYear = 1801;
            endYear = 1900;
            break;
        }
        
        filteredBooks = filteredBooks.filter(book => 
          book.year >= startYear && book.year <= endYear
        );
      }
      
      // Apply sorting
      const sortValue = sortSelect.value;
      switch(sortValue) {
        case 'title-asc':
          filteredBooks.sort((a, b) => a.title.localeCompare(b.title));
          break;
        case 'title-desc':
          filteredBooks.sort((a, b) => b.title.localeCompare(a.title));
          break;
        case 'year-asc':
          filteredBooks.sort((a, b) => a.year - b.year);
          break;
        case 'year-desc':
          filteredBooks.sort((a, b) => b.year - a.year);
          break;
        case 'rating-asc':
          filteredBooks.sort((a, b) => a.rating - b.rating);
          break;
        case 'rating-desc':
          filteredBooks.sort((a, b) => b.rating - a.rating);
          break;
        // Default keeps original order
      }
      
      // Update display
      displayBooks(filteredBooks);
      updateBookCount(filteredBooks.length, books.length);
    }

    // Update book count display
    function updateBookCount(displayed, total) {
      bookCount.textContent = `Displaying ${displayed} of ${total} books`;
    }

    // Initialize the library when the page loads
    document.addEventListener('DOMContentLoaded', initLibrary);