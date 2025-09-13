<?php
require_once __DIR__ . '/../../Models/User.php';

class UserController {
    public function index() {
        return User::all();
    }

    public function store($data) {
        return User::create($data);
    }
}
