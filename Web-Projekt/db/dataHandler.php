<?php
include("./models/appointment.php");
function login()
    {
        $server = "localhost";
        $user = "bif2webscriptinguser";
        $password = "bif2021";
        $database = "appointments";
        $mysqli = new mysqli($server, $user, $password, $database);
        if ($mysqli->connect_errno) {
            echo "Fehler beim Zugriff auf MySQL: (" . $mysqli->connect_errno . ") " . $mysqli->connect_error;
        }else{
            //echo "Datenbankverbingund da!";
        }
        $mysqli->set_charset("utf8");
        return $mysqli;
    }

//INSERT INTO `appointment` (`ap_ID`, `ap_NAME`, `ap_TITLE`, `ap_ENDDATEVOTE`, `ap_DATE`, `ap_LOCATION`, `ap_COMMENTS`) VALUES (NULL, 'Yoda', 'Jedi-Master', '2024-04-30', '2024-04-29', 'Kashyyyk', 'I feel a disturbance in the force...')
//DELETE FROM appointment WHERE `appointment`.`ap_ID` = 16
class DataHandler
{
    

    public function queryAppointments()
    {
        $res =  $this->getDemoData();
        return $res;
    }

    public function queryAppointmentById($id)
    {
        $result = array();
        foreach ($this->queryAppointments() as $val) {
            if ($val[0]->id == $id) {
                array_push($result, $val);
            }
        }
        return $result;
    }
    public function queryPOSTappointment($data)
    {
        $mysql = login();
        //echo $data["name"];
        $name = $data["name"];
        $title = $data["title"];
        $location = $data["location"];
        $enddatevote = $data["enddatevote"];
        $date = $data["date"];
        $comments = $data["comments"];
        $mysql->query("INSERT INTO `appointment` (`ap_ID`, `ap_NAME`, `ap_TITLE`, `ap_ENDDATEVOTE`, `ap_DATE`, `ap_LOCATION`, `ap_COMMENTS`) VALUES (NULL, '$name', '$title', '$enddatevote', '$date', '$location', '$comments')");
        return 200;
    }
    public function queryDELETEappointment($id)
    {
        $mysql = login();
        //echo "DELETE FROM appointment WHERE `appointment`.`ap_ID` = $id";
        $mysql->query("DELETE FROM appointment WHERE `appointment`.`ap_ID` = $id");
        return 200;
    }
    public function querymysqlappointments()
    {
        $mysql = login();
        $result = $mysql->query("SELECT * FROM appointment");   
        $array = array();
        $a = 0;

        while($row = $result->fetch_object()){
            //$appointment = new Appointment($row["ap_ID"],$row["ap_NAME"],$row["ap_TITLE"],$row["ap_ENDDATEVOTE"],$row["ap_DATE"],$row["ap_LOCATION"],$row["ap_COMMENTS"]);
            $appointment = new Appointment($row->ap_ID,$row->ap_NAME,$row->ap_TITLE,$row->ap_ENDDATEVOTE,$row->ap_DATE,$row->ap_LOCATION,$row->ap_COMMENTS);
            $array[$a] = $appointment;
            $a++;
        }
        return $array;
    }
    public function querymysqlappointmentId($id)
    {
        $mysql = login();
        $result = $mysql->query("SELECT * FROM appointment WHERE ap_ID = $id");   
        $array = array();
        $a = 0;

        while($row = $result->fetch_object()){
            //$appointment = new Appointment($row["ap_ID"],$row["ap_NAME"],$row["ap_TITLE"],$row["ap_ENDDATEVOTE"],$row["ap_DATE"],$row["ap_LOCATION"],$row["ap_COMMENTS"]);
            $appointment = new Appointment($row->ap_ID,$row->ap_NAME,$row->ap_TITLE,$row->ap_ENDDATEVOTE,$row->ap_DATE,$row->ap_LOCATION,$row->ap_COMMENTS);
            $array[$a] = $appointment;
            $a++;
        }
        return $array;
    }

    private static function getDemoData()
    {
        $demodata = [
            [new Appointment(1,"Josef Hadl", "Dr.", "20.04.2024", "15.04.2024","Krankenhaus","no comments")],
            [new Appointment(2,"Birgit Bauer", "Mag.", "21.04.2024", "16.04.2024","Schule","no comments")],
            [new Appointment(3,"Walter Rosenschanz", "", "22.04.2024", "17.04.2024","Magistrat","no comments")],
            [new Appointment(4,"Mohammed El-Kafrawy", "Dr. med.", "15.04.2024", "10.04.2024","Pathologie","no comments")],
            [new Appointment(5,"Jesus Christus", "Bsc", "18.04.2024", "15.04.2024","Kirche","no comments")],
            [new Appointment(6,"Judas vanHausen", "Bsc", "15.04.2024", "10.04.2024","Markt","no comments")]
        ];
        return $demodata;
    }
}
