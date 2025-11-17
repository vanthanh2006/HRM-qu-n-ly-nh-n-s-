<?php
require_once(__DIR__ . '/../models/EmployeeModel.php');

class EmployeeController {
    private $model;
    public function __construct() { $this->model = new EmployeeModel(); }
    public function handle($method, $params) {
        if ($method === 'GET') {
            if (isset($params['id'])) echo json_encode($this->model->getById($params['id']));
            else echo json_encode($this->model->getAll());
        } elseif ($method === 'POST') {
            $data = json_decode(file_get_contents('php://input'), true);
            $this->model->add($data);
            echo json_encode(['status'=>'ok']);
        } elseif ($method === 'PUT') {
            $data = json_decode(file_get_contents('php://input'), true);
            $this->model->update($params['id'], $data);
            echo json_encode(['status'=>'ok']);
        } elseif ($method === 'DELETE') {
            $this->model->delete($params['id']);
            echo json_encode(['status'=>'ok']);
        }
    }
}
?>