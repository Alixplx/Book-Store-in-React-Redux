

const BooksList = ({ isLoading, books, isLoggedIn, dispatch, deleteBook, getBookId }) => {
  
  const bookList = books.length > 0 ? books.map((book) => (

    <li key={book.id} className='list-group-item d-flex  justify-content-between align-items-center'>
              
      <div>{book.title}</div>
      
      <div className='btn-group' role='group'>
        
        <button type='button' className='btn btn-primary' disabled={!isLoggedIn} onClick={() => getBookId(book.id)}>Read</button>
        <button type='button' className='btn btn-danger ml-1' disabled={!isLoggedIn} 
                onClick={() => dispatch(deleteBook(book)).unwrap().then((orgPromse) => console.log(orgPromse)).catch((err) => console.log(err))}>
          Delete
        </button>
      </div>
    </li>
  )) : "No books available";

  return (
    
    <div>
      
      <h2>Books List</h2>
      
      {
        isLoading ? (
          "Loading..."
        ) : (

          <ul className='list-group'>

            {bookList}
          </ul>  
        )
      }

    </div>
  );
};

export default BooksList;
