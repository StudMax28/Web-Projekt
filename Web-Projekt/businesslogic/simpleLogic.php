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
            case "querymysqltermine":
                $res = $this->dh->querymysqltermine();
                break;
            case "querymysqlUsers":
                $res = $this->dh->querymysqlUsers();
                break;
            case "querymysqlVotes":
                $res = $this->dh->querymysqlVotes();
                break;
            case "querymysqlcomments":
                $res = $this->dh->querymysqlcomments();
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
            case "querymysqlterminId":
                $res = $this->dh->querymysqlterminId($param);
                break; 
            case "querymysqlUsers":
                $res = $this->dh->querymysqlUsers();
                break; 
            case "querymysqlVotesId":
                $res = $this->dh->querymysqlVotesId($param);
                break;  
            case "querymysqlcommentsId":
                $res = $this->dh->querymysqlcommentsId($param);
                break; 
            case "querymysqlauswahlId":
                $res = $this->dh->querymysqlauswahlId($param);
                break; 
            case "queryPOSTcomment":
                $res = $this->dh->insertComment($param);
                break;
            case "queryPOSTvotes":
                $res = $this->dh->queryPOSTvotes($param);
                break;
            case "queryPOSTuser":
                $res = $this->dh->queryPOSTuser($param);
                break;     

            default:
                $res = null;
                break;
        }
        return $res;
    }
}
