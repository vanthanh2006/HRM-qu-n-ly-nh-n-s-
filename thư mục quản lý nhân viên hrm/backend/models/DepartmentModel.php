<?php
require_once(__DIR__ . '/../config.php');

class DepartmentModel {
    private $pdo;
    public function __construct() {
        $this->pdo = DB::getConnection();
    }

    public function getAll() {
        $stmt = $this->pdo->query("SELECT * FROM departments");
        return $stmt->fetchAll();
    }

    public function getById($id) {
        $stmt = $this->pdo->prepare("SELECT * FROM departments WHERE id = ?");
        $stmt->execute([$id]);
        return $stmt->fetch();
    }

    public function add($name) {
        $stmt = $this->pdo->prepare("INSERT INTO departments (name) VALUES (?)");
        return $stmt->execute([$name]);
    }

    public function update($id, $name) {
        $stmt = $this->pdo->prepare("UPDATE departments SET name=? WHERE id=?");
        return $stmt->execute([$name, $id]);
    }

    public function delete($id) {
        $stmt = $this->pdo->prepare("DELETE FROM departments WHERE id=?");
        return $stmt->execute([$id]);
    }
}
?>