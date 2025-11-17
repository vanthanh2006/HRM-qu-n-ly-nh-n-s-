<?php
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') exit;

$uri = explode('/', trim(parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH), '/'));

if ($uri[1] === 'api' && $uri[2] === 'employees') {
    require_once(__DIR__ . '/controllers/EmployeeController.php');
    $controller = new EmployeeController();
    $params = [];
    if (isset($uri[3])) $params['id'] = $uri[3];
    $controller->handle($_SERVER['REQUEST_METHOD'], $params);
} elseif ($uri[1] === 'api' && $uri[2] === 'departments') {
    require_once(__DIR__ . '/controllers/DepartmentController.php');
    $controller = new DepartmentController();
    $params = [];
    if (isset($uri[3])) $params['id'] = $uri[3];
    $controller->handle($_SERVER['REQUEST_METHOD'], $params);
} else {
    echo json_encode(['error'=>'Unknown route']);
}
?>