<?php

class User {
    public static $users = [
        ['id'=>1,'name'=>'Alice','email'=>'alice@example.com'],
        ['id'=>2,'name'=>'Bob','email'=>'bob@example.com'],
    ];

    public static function all() {
        return self::$users;
    }

    public static function create($data) {
        $data['id'] = count(self::$users) + 1;
        self::$users[] = $data;
        return $data;
    }
}
