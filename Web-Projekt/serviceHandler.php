<?php
include("businesslogic/simpleLogic.php");


$param = "";
$method = "";

//PHP kann standardmäßig nicht auf DELETE || PUT Anfragen antworten -_-
if ($_SERVER['REQUEST_METHOD'] === 'DELETE') {
    parse_str(file_get_contents("php://input"), $_DELETE);
}

isset($_GET["method"]) ? $method = $_GET["method"] : false;
isset($_GET["param"]) ? $param = $_GET["param"] : false;

isset($_POST["method"]) ? $method = $_POST["method"] : false;
isset($_POST["param"]) ? $param = $_POST["param"] : false;

isset($_DELETE["method"]) ? $method = $_DELETE["method"] : false;
isset($_DELETE["param"]) ? $param = $_DELETE["param"] : false;

$logic = new SimpleLogic();
$result = $logic->handleRequest($method, $param);
if ($result == null) {
    response("GET", 400, null);
} else {
    response("GET", 200, $result);
}

function response($method, $httpStatus, $data)
{
    
    header('Content-Type: application/json');
    header('Access-Control-Allow-Origin: *');
    header('Access-Control-Allow-Methods: GET, POST, DELETE');
    header("Access-Control-Allow-Headers: X-Requested-With");
    switch ($method) {
        case "GET":
            http_response_code($httpStatus);
            echo (json_encode($data));
            break;
        case "POST":
            http_response_code($httpStatus);
            echo (json_decode($data));
            break;
        case "DELETE":
            http_response_code($httpStatus);
            echo (json_encode($data));
            break;    
        default:
            http_response_code(405);
            echo ("Method not supported yet!");
            break;
    }
}
