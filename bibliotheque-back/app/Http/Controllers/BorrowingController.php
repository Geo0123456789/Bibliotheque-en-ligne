<?php
require_once __DIR__ . '/../../Models/Borrowing.php';

class BorrowingController {
    public function index() {
        return Borrowing::all();
    }

    public function store($data) {
        return Borrowing::create($data);
    }

    public function returnBook($id) {
        return Borrowing::returnBook($id);
    }
}

