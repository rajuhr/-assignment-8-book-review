import { toast } from "react-toastify";


export const getBooks = () => {
    let books = []
    const storedBooks = localStorage.getItem('books')
    if (storedBooks) {
        books = JSON.parse(storedBooks)


    }
    return books
}

export const saveToReadList = (book) => {
    let books = getBooks()
    const exits = books?.find(data => data.id == book.id)
    if (exits) {
        return toast.error('already in read');
    }
    books.push(book)
    localStorage.setItem('books', JSON.stringify(books))
    toast.success('added to read')


};
export const getWish = () => {
    let wishList = []
    const storedwishList = localStorage.getItem('wishList');
    if (storedwishList) {
        wishList = JSON.parse(storedwishList);


    }
    return wishList;

}
export const savewishList = (book) => {
    let wishList = getWish()
    const exits = wishList?.find(data => data.id == book.id)
    if (exits) {
        return toast.error('already added to wishlist');

    }
    let books = getBooks()
    const exitsBook = books?.find(data => data.id == book.id)
    if (exitsBook) {
        return toast.error('Book is already in read');

    }
    wishList.push(book)
    localStorage.setItem('wishList', JSON.stringify(wishList))
    toast.success('added to wishList');

}