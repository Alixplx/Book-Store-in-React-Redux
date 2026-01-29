import BookInfo from './BookInfo';
import BooksList from './BooksList';
import { useDispatch, useSelector} from "react-redux"
import { useEffect, useState } from 'react';
import { getBooks, deleteBook } from '../../store/bookSlice';
import './book.css';


const PostContainer = () => {

  const [selectedBook, setSelectedBook] = useState(null);
  const { isLoading, books } = useSelector((state) => state.book)
  const { isLoggedIn } = useSelector((state) => state.auth)
  const dispatch = useDispatch()

  useEffect(() => {

    dispatch(getBooks())

  }, [dispatch])

  const getBookId = (id) => {

    const selectedBookId = books.find(book => book.id === id)
    setSelectedBook((prev) => { return {...prev, ...selectedBookId}})
  }

  return (

    <>

      <hr className='my-5' />
      
      <div className='row'>
        
        <div className='col'>
          
          <BooksList isLoading={isLoading} books={books} isLoggedIn={isLoggedIn} dispatch={dispatch} deleteBook={deleteBook} getBookId={getBookId} />
        </div>
        
        <div className='col side-line'>
          
          <BookInfo info={selectedBook} />
        </div>
      </div>
    </>
  );
};

export default PostContainer