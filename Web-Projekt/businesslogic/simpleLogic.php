<?php
include("db/dataHandler.php");

class SimpleLogic
{
    private $dh;
    function __construct()
    {
        $this->dh = new DataHandler();
    }

    function handleRequest($method, $param)
    {
        switch ($method) {
            case "queryAppointments":
                $res = $this->dh->queryAppointments();
                break;
            case "queryAppointmentById":
                $res = $this->dh->queryAppointmentById($param);
                break;
            case "querymysqlappointments":
                $res = $this->dh->querymysqlappointments();
                break;
            case "querymysqlappointmentId":
                $res = $this->dh->querymysqlappointmentId($param);
                break;
            case "queryPOSTappointment":
                $res = $this->dh->queryPOSTappointment($param);
                break;
            case "queryDELETEappointment":
                $res = $this->dh->queryDELETEappointment($param);
                break;    
            default:
                $res = null;
                break;
        }
        return $res;
    }
}
