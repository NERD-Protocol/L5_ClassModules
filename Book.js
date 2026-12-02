class Book
{
    constructor(pageNum, name, isOpened)
    {
        this._pageNum = pageNum;
        this._name = name;
        this._isOpened = isOpened;
    }

    get PageNum()
    {
        return this._pageNum;
    }
    set PageNum(value)
    {
        if(value > 0)
            this._pageNum = value;
        else
            console.error("Колчество страниц должно быть больше 0");
    }

    get Name()
    {
        return this._name;
    }
    set Name(value)
    {
        if(value.length > 0)
            this._name = value;
        else
            console.error("Имя не должно быть пустым");
    }

    get IsOpened()
    {
        return this._isOpened;
    }
    set IsOpened(value)
    {
        this._isOpened = value;
    }

    Show()
    {
        console.log("Книга под названием ", this._name, " с количеством страниц ", this._pageNum, ", сейчас открыта: ", this._isOpened);
    }

    Delete()
    {
        this._pageNum = null;
        this._name = null;
        this._isOpened = null;
        console.log("Книгу удалили");
    }

    Copy()
    {
        return this;
    }

    #OpenBook()
    {
        this._isOpened = true;
        console.log("Книга открыта");
    }

    Open()
    {
        this.#OpenBook();
    }

    static Clone(book)
    {
        return new Book(book._pageNum, book._name, book._isOpened);
    }
}

export default Book;