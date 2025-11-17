<?php
require_once(__DIR__ . '/../models/DepartmentModel.php');
require_once(__DIR__ . '/../utils/Validator.php');

class DepartmentController {
    private $model;
    public function __construct() { 
        $this->model = new DepartmentModel(); 
    }

    public function handle($method, $params) {
        if ($method === 'GET') {
            if (isset($params['id'])) {
                echo json_encode($this->model->getById($params['id']));
            } else {
                echo json_encode($this->model->getAll());
            }
        } elseif ($method === 'POST') {
            $data = json_decode(file_get_contents('php://input'), true);
            if (!Validator::required($data, 'name')) {
                http_response_code(400);
                echo json_encode(['error' => 'Tên phòng ban không được bỏ trống!']);
                return;
            }
            $this->model->add($data['name']);
            echo json_encode(['status'=>'ok']);
        } elseif ($method === 'PUT') {
            $data = json_decode(file_get_contents('php://input'), true);
            if (!Validator::required($data, 'name')) {
                http_response_code(400);
                echo json_encode(['error' => 'Tên phòng ban không được bỏ trống!']);
                return;
            }
            $this->model->update($params['id'], $data['name']);
            echo json_encode(['status'=>'ok']);
        } elseif ($method === 'DELETE') {
            $this->model->delete($params['id']);
            echo json_encode(['status'=>'ok']);
        }
    }
}
?>