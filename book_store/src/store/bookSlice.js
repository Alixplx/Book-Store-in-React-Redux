import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';

const initialState = {

    books: [],
    isLoading: false,
    error: null,
    bookInfo: null
}

export const getBooks = createAsyncThunk('book/getBooks', async (_, thunkAPI) => {

    const { rejectWithValue} = thunkAPI

    try {
        
        const response = await fetch("http://localhost:3000/books")
        const data = await response.json()
        return data

    } catch (error) {
        
        return rejectWithValue(error.message)
    }
})

export const getBook = createAsyncThunk('book/getBook', async (book, thunkAPI) => {

    const { rejectWithValue} = thunkAPI

    try {
        
        await fetch(`http://localhost:3000/books/${book.id}`, {

            method: "GET",
            headers: { "Content-Type": "application/json; charset=utf-8" }
        })
        
        return book

    } catch (error) {
        
        return rejectWithValue(error.message)
    }

})

export const insertBook = createAsyncThunk('book/insertBook', async (booksData, thunkAPI) => {

    const { rejectWithValue, getState} = thunkAPI

    try {

        booksData.userName = getState().auth.name

        const response = await fetch("http://localhost:3000/books", { 
            method: "POST", body: JSON.stringify(booksData), headers: { "Content-Type": "application/json; charset=utf-8" } 
        })

        const data = await response.json()
        return data

    } catch (error) {
        
        return rejectWithValue(error.message)
    }
})

export const deleteBook = createAsyncThunk('book/deleteBook', async (item, thunkAPI) => {

    const { rejectWithValue} = thunkAPI

    try {
        
        await fetch(`http://localhost:3000/books/${item.id}`, {method: "DELETE"})
        return item

    } catch (error) {
        
        return rejectWithValue(error.message)
    }
})

const bookSlice = createSlice({

    name: "book",
    initialState,
    extraReducers: (builder) => {

        // Get Books
        builder.addCase(getBooks.pending, (state, action) => {

            state.isLoading = true
            state.error = null
        }),
        builder.addCase(getBooks.fulfilled, (state, action) => {

            state.isLoading = false
            state.books = action.payload
            state.error = null
        }),
        builder.addCase(getBooks.rejected, (state, action) => {

            state.isLoading = false
            state.error = action.payload
        }),

        // Insert Book
        builder.addCase(insertBook.pending, (state, action) => {

            state.isLoading = true
            state.error = null
        }),
        builder.addCase(insertBook.fulfilled, (state, action) => {

            state.isLoading = false
            state.books.push(action.payload)
            state.error = null
        }),
        builder.addCase(insertBook.rejected, (state, action) => {

            state.isLoading = false
            state.error = action.payload
        })

        // Delete Book
        builder.addCase(deleteBook.pending, (state, action) => {

            state.isLoading = true
            state.error = null
        }),
        builder.addCase(deleteBook.fulfilled, (state, action) => {

            state.isLoading = false
            state.books = state.books.filter(book => book.id !== action.payload.id)
            state.error = null
        }),
        builder.addCase(deleteBook.rejected, (state, action) => {

            state.isLoading = false
            state.error = action.payload
        })

        // Get Book
        builder.addCase(getBook.fulfilled, (state, action) => {

            state.isLoading = false
            state.bookInfo = action.payload
        })
    },
})


export default bookSlice.reducer