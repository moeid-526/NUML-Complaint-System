<?php
$con= new mysqli("localhost","PMYLS","","complaintsdb");
if(!$con){
    die(mysqli_error($con));
}


if(isset($_POST["submit"])){
    // Retrieve POST data safely
    $name = $_POST['name'];
    $systemId = $_POST['systemId'];
    $date = $_POST['date'];
    $category = $_POST['category'];
    $complaintDescription = $_POST['complaintDescription'];
    $currentTimestamp = date("Y-m-d H:i:s"); // Capture the current date and time

    // Prepare SQL statement to prevent SQL injection
    $stmt = $con->prepare("INSERT INTO complaintdata (name, systemId, date, category, complaintsDescription, timestamp) VALUES (?, ?, ?, ?, ?, ?)");

    if($stmt) {
        $stmt->bind_param("ssssss", $name, $systemId, $date, $category, $complaintDescription, $currentTimestamp);

        // Execute the query
        if($stmt->execute()) {
            echo "Complaint Submitted Successfully.";
            exit();
        } else {
            die("Error executing query: " . $stmt->error);
        }
    } else {
        die("Failed to prepare statement: " . $con->error);
    }
}
?>
