<?php
// Include your database connection file or add the connection code here
$servername = "localhost";
$username = "root";
$password = "";
$dbname = "ceb_inform";

$conn = new mysqli($servername, $username, $password, $dbname);

// Check connection
if ($conn->connect_error) {
    die("Connection failed: " . $conn->connect_error);
}

if ($_SERVER["REQUEST_METHOD"] == "POST") {
    $account_no = $_POST["account_no"];
    $first_name = $_POST["first_name"];
    $last_name = $_POST["last_name"];
    $password = password_hash($_POST["password"], PASSWORD_DEFAULT);
    $address = $_POST["address"];
    $userLevel = isset($_POST["address"], "User");
    $email = $_POST["email"];
    $contact_no = $_POST["contact_no"];
    $province = $_POST["Province"];
    $district = $_POST["District"];

    $stmt = $conn->prepare("INSERT INTO users (account_no, first_name, last_name, PASSWORD, address, email, contact_no, province, district, userLevel ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)");
    $stmt->bind_param("sssssssss", $account_no, $first_name, $last_name, $password, $address, $email, $contact_no, $province, $district, $userLevel);

    if ($stmt->execute()) {
        header("Location: login.html");
        exit();
    } else {
        echo "Error: " . $stmt->error;
    }

    $stmt->close();
}

$conn->close();
?>