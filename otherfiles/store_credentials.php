<?php
header('Content-Type: application/json');
// Connection to SQL Server
$serverName = "DESKTOP-1VNNIKF";
$connectionOptions = [
    "Database" => "UsersLogin",
    "Uid" => "DESKTOP-1VNNIKF\PMYLS",
    "PWD" => "moeid7861"
];

// Connect to SQL Server
$conn = sqlsrv_connect($serverName, $connectionOptions);

if ($conn === false) {
    echo json_encode(["success" => false, "message" => "Database connection failed."]);
    exit;
}

// Get email and password from POST request
$email = $_POST['email'] ?? null;
$password = $_POST['password'] ?? null;

// Check if email and password are provided
if (!$email || !$password) {
    echo json_encode(["success" => false, "message" => "Email and password are required."]);
    exit;
}

// Query the database for the user
$sql = "SELECT PasswordHash FROM Users WHERE Email = ?";
$params = [$email];
$stmt = sqlsrv_query($conn, $sql, $params);

if ($stmt === false) {
    echo json_encode(["success" => false, "message" => "Error querying the database."]);
    exit;
}

// Check if the email exists
if (sqlsrv_fetch($stmt) === false) {
    echo json_encode(["success" => false, "message" => "Invalid email or password."]);
    exit;
}

// Get the stored hashed password
$storedHash = sqlsrv_get_field($stmt, 0);

// Verify the password
if (!password_verify($password, $storedHash)) {
    echo json_encode(["success" => false, "message" => "Invalid email or password."]);
    exit;
}

// Successful login
echo json_encode(["success" => true, "message" => "Login successful!"]);

// Close the connection
sqlsrv_close($conn);
?>
