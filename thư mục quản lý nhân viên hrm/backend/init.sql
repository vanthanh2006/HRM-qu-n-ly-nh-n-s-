CCREATE DATABASE IF NOT EXISTS hrm_db DEFAULT CHARSET=utf8mb4;
USE hrm_db;

-- Bảng phòng ban
CREATE TABLE IF NOT EXISTS departments (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(128) NOT NULL
);

-- Dữ liệu mẫu phòng ban
INSERT INTO departments (name) VALUES 
('Hành chính'), 
('Kỹ thuật')
ON DUPLICATE KEY UPDATE name=VALUES(name);

-- Bảng vị trí/chức vụ
CREATE TABLE IF NOT EXISTS positions (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(128) NOT NULL,
    description VARCHAR(255)
);

-- Dữ liệu mẫu vị trí
INSERT INTO positions (name, description) VALUES
('Developer', 'Lập trình'),
('HR', 'Nhân sự')
ON DUPLICATE KEY UPDATE name=VALUES(name), description=VALUES(description);

-- Bảng nhân viên
CREATE TABLE IF NOT EXISTS employees (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(128),
    departmentId INT,
    positionId INT,
    salary DECIMAL(12,2),
    startDate DATE,
    FOREIGN KEY (departmentId) REFERENCES departments(id) ON DELETE SET NULL,
    FOREIGN KEY (positionId) REFERENCES positions(id) ON DELETE SET NULL
);

-- Dữ liệu mẫu nhân viên
INSERT INTO employees (name, departmentId, positionId, salary, startDate) VALUES
('Nguyễn Văn A', 1, 1, 1200, '2023-01-10'),
('Trần Thị B', 2, 2, 1500, '2024-03-05')
ON DUPLICATE KEY UPDATE name=VALUES(name), departmentId=VALUES(departmentId), positionId=VALUES(positionId), salary=VALUES(salary), startDate=VALUES(startDate);

-- (Các bảng khác như attendance, leaves,... bạn tạo thêm nếu cần)