<?php
require_once __DIR__ . '/../../Models/Book.php';

class BookController {
    public function index() {
        return Book::all();
    }

    public function store($data) {
        return Book::create($data);
    }
}
