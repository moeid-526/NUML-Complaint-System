<?php

// Allow requests from your frontend origin
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json");

// Handle preflight OPTIONS request
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    exit(0);
}

require 'vendor/autoload.php'; // Ensure Composer's autoload is included

try {
    // Get request data
    $input = json_decode(file_get_contents("php://input"), true);

    if (!isset($input['systemId'])) {
        http_response_code(400);
        echo json_encode(['status' => 'error', 'message' => 'System ID is required']);
        exit;
    }

    $systemId = $input['systemId'];

    // Connect to MongoDB
    $client = new MongoDB\Client("mongodb://localhost:27017");
    $collection = $client->ComplaintsDB->complaintData;

    // Delete the complaint
    $deleteResult = $collection->deleteOne(['systemId' => $systemId]);

    if ($deleteResult->getDeletedCount() === 1) {
        echo json_encode(['status' => 'success', 'message' => 'Complaint deleted successfully']);
    } else {
        http_response_code(404);
        echo json_encode(['status' => 'error', 'message' => 'Complaint not found']);
    }
} catch (MongoDB\Driver\Exception\Exception $e) {
    // Handle MongoDB-specific errors
    http_response_code(500);
    echo json_encode(['status' => 'error', 'message' => 'Database error occurred', 'details' => $e->getMessage()]);
} catch (Exception $e) {
    // Handle general errors
    http_response_code(500);
    echo json_encode(['status' => 'error', 'message' => 'An unexpected error occurred', 'details' => $e->getMessage()]);
}
?>
