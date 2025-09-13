<?php
header('Content-Type: application/json');

require_once __DIR__ . '/../middleware/middleware.php';
require_once __DIR__ . '/../app/Models/Book.php';
require_once __DIR__ . '/../app/Models/User.php';
require_once __DIR__ . '/../app/Models/Borrowing.php';
require_once __DIR__ . '/../app/Http/Controllers/BookController.php';
require_once __DIR__ . '/../app/Http/Controllers/UserController.php';
require_once __DIR__ . '/../app/Http/Controllers/BorrowingController.php';


checkApiKey();

$uri = parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH);
$method = $_SERVER['REQUEST_METHOD'];


$base = rtrim(dirname($_SERVER['SCRIPT_NAME']), '/');
$path = '/' . trim(preg_replace('#^' . preg_quote($base) . '#', '', $uri), '/');
$path = '/' . trim($path, '/'); 
if ($path === '/api/books' && $method === 'GET') {
    $controller = new BookController();
    echo json_encode($controller->index());
    exit;
}
if ($path === '/api/books' && $method === 'POST') {
    $controller = new BookController();
    $data = json_decode(file_get_contents('php://input'), true) ?: [];
    echo json_encode($controller->store($data));
    exit;
}
if (preg_match('#^/api/books/(\d+)$#', $path, $m) && $method === 'GET') {
    $controller = new BookController();
    echo json_encode($controller->show($m[1]));
    exit;
}
if (preg_match('#^/api/books/(\d+)$#', $path, $m) && $method === 'PUT') {
    $controller = new BookController();
    $data = json_decode(file_get_contents('php://input'), true) ?: [];
    echo json_encode($controller->update($m[1], $data));
    exit;
}
if (preg_match('#^/api/books/(\d+)$#', $path, $m) && $method === 'DELETE') {
    $controller = new BookController();
    echo json_encode($controller->destroy($m[1]));
    exit;
}


if ($path === '/api/users' && $method === 'GET') {
    $controller = new UserController();
    echo json_encode($controller->index());
    exit;
}
if ($path === '/api/users' && $method === 'POST') {
    $controller = new UserController();
    $data = json_decode(file_get_contents('php://input'), true) ?: [];
    echo json_encode($controller->store($data));
    exit;
}


if ($path === '/api/borrowings' && $method === 'GET') {
    $controller = new BorrowingController();
    echo json_encode($controller->index());
    exit;
}
if ($path === '/api/borrowings' && $method === 'POST') {
    $controller = new BorrowingController();
    $data = json_decode(file_get_contents('php://input'), true) ?: [];
    echo json_encode($controller->store($data));
    exit;
}
if (preg_match('#^/api/borrowings/(\d+)/return$#', $path, $m) && $method === 'PUT') {
    $controller = new BorrowingController();
    echo json_encode($controller->returnBook($m[1]));
    exit;
}


http_response_code(404);
echo json_encode(['error' => 'Route not found']);
