<?php

// Allow requests from your frontend origin
header("Access-Control-Allow-Origin: http://127.0.0.1:5501"); // Replace with your frontend URL
header("Access-Control-Allow-Methods: POST, GET, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");

// Handle preflight OPTIONS request
if ($_SERVER['REQUEST_METHOD'] == 'OPTIONS') {
    exit(0);
}

// Include the MongoDB client library
require 'vendor/autoload.php'; // Make sure Composer and MongoDB PHP Library are installed

use MongoDB\Client;

// Connect to MongoDB
try {
    $mongoClient = new Client("mongodb://localhost:27017"); // Adjust connection string if necessary
    $db = $mongoClient->ComplaintsDB; // Replace with your database name
    $collection = $db->complaintData; // Replace with your collection name
} catch (Exception $e) {
    header('Content-Type: application/json');
    http_response_code(500);
    echo json_encode(['status' => 'error', 'message' => 'Failed to connect to MongoDB: ' . $e->getMessage()]);
    exit;
}

// Check if the request method is POST
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    // Get the raw POST data from the request body
    $inputData = file_get_contents("php://input");
    
    // Decode the JSON data
    $data = json_decode($inputData, true);
    
    // Check if required fields are present
    if (isset($data['name'], $data['systemId'], $data['date'], $data['category'], $data['complaintDescription'])) {
        // Add a timestamp to the data
        $data['timestamp'] = new MongoDB\BSON\UTCDateTime();

        try {
            // Insert the data into the MongoDB collection
            $insertResult = $collection->insertOne($data);

            // Send a success response back as JSON
            header('Content-Type: application/json');
            echo json_encode([
                'status' => 'success',
                'message' => 'Complaint submitted successfully!',
                'insertedId' => (string)$insertResult->getInsertedId()
            ]);
        } catch (Exception $e) {
            header('Content-Type: application/json');
            http_response_code(500);
            echo json_encode([
                'status' => 'error',
                'message' => 'Failed to save complaint: ' . $e->getMessage()
            ]);
        }
    } else {
        // If any required field is missing, return an error response
        header('Content-Type: application/json');
        http_response_code(400);
        echo json_encode(['status' => 'error', 'message' => 'Missing required fields']);
    }
} else {
    // Handle non-POST requests
    header('HTTP/1.1 405 Method Not Allowed');
    header('Content-Type: application/json');
    echo json_encode(['status' => 'error', 'message' => 'Method Not Allowed']);
}
?>
