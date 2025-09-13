<?php

class Book {
    public static $books = [
        ['id'=>1,'title'=>'1984','author'=>'George Orwell','available'=>true],
        ['id'=>2,'title'=>'Le Petit Prince','author'=>'Saint-Exupéry','available'=>true],
    ];

    public static function all() {
        return self::$books;
    }
}

