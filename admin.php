<?php

// Allow requests from your frontend origin
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json");

// Handle preflight OPTIONS request
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    exit(0);
}

require 'vendor/autoload.php'; // Ensure Composer's autoload is included

try {
    // Connect to MongoDB
    $client = new MongoDB\Client("mongodb://localhost:27017");
    $collection = $client->ComplaintsDB->complaintData;

    // Fetch complaints from MongoDB
    $complaints = $collection->find([], ['sort' => ['timestamp' => -1]]); // Sort by newest first

    $result = [];
    foreach ($complaints as $complaint) {
        $result[] = [
            'name' => isset($complaint['name']) ? $complaint['name'] : 'N/A',
            'systemId' => isset($complaint['systemId']) ? $complaint['systemId'] : 'N/A',
            'date' => isset($complaint['date']) ? $complaint['date'] : 'N/A',
            'category' => isset($complaint['category']) ? $complaint['category'] : 'N/A',
            'description' => isset($complaint['complaintDescription']) ? $complaint['complaintDescription'] : 'N/A',
            'timestamp' => isset($complaint['timestamp']) ? $complaint['timestamp']->toDateTime()->format('Y-m-d H:i:s') : 'N/A',
        ];
    }

    // Send the response as JSON
    echo json_encode([
        'status' => 'success',
        'data' => $result
    ]);
} catch (MongoDB\Driver\Exception\Exception $e) {
    // Handle MongoDB-specific errors
    http_response_code(500);
    echo json_encode([
        'status' => 'error',
        'message' => 'Database error occurred',
        'details' => $e->getMessage()
    ]);
} catch (Exception $e) {
    // Handle general errors
    http_response_code(500);
    echo json_encode([
        'status' => 'error',
        'message' => 'An unexpected error occurred',
        'details' => $e->getMessage()
    ]);
}
?>

