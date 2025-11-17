<?php
require_once(__DIR__ . '/../config.php');

class EmployeeModel {
    private $pdo;
    public function __construct() {
        $this->pdo = DB::getConnection();
    }
    public function getAll() {
        $stmt = $this->pdo->query("SELECT * FROM employees");
        return $stmt->fetchAll();
    }
    public function getById($id) {
        $stmt = $this->pdo->prepare("SELECT * FROM employees WHERE id=?");
        $stmt->execute([$id]);
        return $stmt->fetch();
    }
    public function add($data) {
        $stmt = $this->pdo->prepare("INSERT INTO employees (name, departmentId, positionId, salary, startDate) VALUES (?, ?, ?, ?, ?)");
        return $stmt->execute([$data['name'], $data['departmentId'], $data['positionId'], $data['salary'], $data['startDate']]);
    }
    public function update($id, $data) {
        $stmt = $this->pdo->prepare("UPDATE employees SET name=?, departmentId=?, positionId=?, salary=?, startDate=? WHERE id=?");
        return $stmt->execute([$data['name'], $data['departmentId'], $data['positionId'], $data['salary'], $data['startDate'], $id]);
    }
    public function delete($id) {
        $stmt = $this->pdo->prepare("DELETE FROM employees WHERE id=?");
        return $stmt->execute([$id]);
    }
}
?>