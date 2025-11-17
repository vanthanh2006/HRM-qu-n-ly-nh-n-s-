<?php
// utils/Validator.php
class Validator {
    // Kiểm tra trường bắt buộc có tồn tại và khác rỗng
    public static function required($data, $field) {
        return isset($data[$field]) && trim($data[$field]) !== '';
    }

    // Kiểm tra độ dài tối đa
    public static function maxLength($data, $field, $max) {
        return isset($data[$field]) && mb_strlen($data[$field]) <= $max;
    }

    // Kiểm tra số dương
    public static function positiveNumber($data, $field) {
        return isset($data[$field]) && is_numeric($data[$field]) && $data[$field] > 0;
    }
}
?>