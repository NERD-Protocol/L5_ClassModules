import Book from "./Book.js";

class Magazine extends Book
{
    constructor(pageNum, name, isOpened, isNew)
    {
        super(pageNum, name, isOpened);
        this._isNew = isNew;
    }

    get IsNew()
    {
        return this._isNew;
    }
    set IsNew(value)
    {
        this._isNew = value;
    }

    Show()
    {
        console.log("Журнал под названием ", this._name, " с количеством страниц ", this._pageNum, ", сейчас открыта: ", this._isOpened, ", новый: ", this._isNew);
    }

    Delete()
    {
        this._pageNum = null;
        this._name = null;
        this._isOpened = null;
        this._isNew = null;        
        console.log("Журнал удалили");
    }

    Copy()
    {
        return this;
    }

    static Clone(magazine)
    {
        return new Magazine(magazine._pageNum, magazine._name, magazine._isOpened, magazine._isNew);
    }
}

export default Magazine;   