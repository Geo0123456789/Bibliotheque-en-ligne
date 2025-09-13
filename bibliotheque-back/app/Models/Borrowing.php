<?php

class Borrowing {
    public static $borrowings = [];

    public static function all() {
        return self::$borrowings;
    }

    public static function create($data) {
        $data['id'] = count(self::$borrowings) + 1;
        $data['borrowed_at'] = date('Y-m-d');
        $data['returned_at'] = null;
        self::$borrowings[] = $data;
        return $data;
    }

    public static function returnBook($id) {
        foreach(self::$borrowings as &$b) {
            if($b['id'] == $id) {
                $b['returned_at'] = date('Y-m-d');
                return $b;
            }
        }
        return null;
    }
}
 
