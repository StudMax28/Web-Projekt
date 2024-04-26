<?php
include("./models/appointment.php");
include("./models/termine.php");
include("./models/users.php");
include("./models/votes.php");
include("./models/comments.php");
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
    public function queryPOSTvotes($data)
    {
        $mysql = login();
        //echo $data["name"];
        $v_termin_id = $data["v_termin_id"];
        $v_user_id = $data["v_user_id"];

        $mysql->query("INSERT INTO `votes` (`v_id`, `v_user_id`, `v_termin_id`) VALUES (NULL, '$v_user_id', '$v_termin_id')");
        return 200;
    }
    public function queryPOSTuser($data)
    {
        $mysql = login();
        //echo $data["name"];
        $u_name = $data["u_name"];

        $mysql->query("INSERT INTO `users` (`u_id`, `u_username`) VALUES (NULL, '$u_name')");
        return 200;
    }
    public function insertComment($data)
    {
        $mysql = login(); // Zugriff auf die login-Funktion innerhalb der Klasse verwenden

        // Daten aus dem übergebenen Array extrahieren
        
        $c_ap_id = $data['c_ap_id']; // ID des zugehörigen Termins oder der zugehörigen Veranstaltung
        $c_user_id = $data['c_user_id']; // ID des Benutzers, der den Kommentar abgibt
        $c_text = $data['c_text'];
        $c_timestamp = $data['c_timestamp'];
        // Der eigentliche Kommentartext


        // SQL-Befehl zum Einfügen eines Kommentars vorbereiten
        $sql = "INSERT INTO `comments` (`c_id`, `c_ap_id`, `c_user_id`, `c_text`, `c_timestamp`) VALUES (NULL,'$c_ap_id','$c_user_id','$c_text','$c_timestamp')";
        $mysql->query($sql);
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
            $appointment = new Appointment($row->ap_ID, $row->ap_TITLE, $row->ap_LOCATION, $row->ap_DATE, $row->ap_ENDDATEVOTE);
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
            $appointment = new Appointment($row->ap_ID, $row->ap_TITLE, $row->ap_LOCATION, $row->ap_DATE, $row->ap_ENDDATEVOTE);
            $array[$a] = $appointment;
            $a++;
        }
        return $array;
    }
    public function querymysqltermine()
    {
        $mysql = login();
        $result = $mysql->query("SELECT * FROM `termine`");   
        $array = array();
        $a = 0;

        while($row = $result->fetch_object()){
            $termine = new Termine($row->t_id, $row->ap_id, $row->t_terminbeginn, $row->t_terminende);
            $array[$a] = $termine;
            $a++;
        }
        return $array;
    }
    public function querymysqluser()
    {
        $mysql = login();
        $result = $mysql->query("SELECT * FROM `termine`");   
        $array = array();
        $a = 0;

        while($row = $result->fetch_object()){
            $termine = new Termine($row->t_id, $row->ap_id, $row->t_terminbeginn, $row->t_terminende);
            $array[$a] = $termine;
            $a++;
        }
        return $array;
    }
    public function querymysqlterminId($id)
    {
        $mysql = login();
        $result = $mysql->query("SELECT * FROM termine WHERE ap_id = $id");   
        $array = array();
        $a = 0;

        while($row = $result->fetch_object()){
            $termine = new Termine($row->t_id, $row->ap_id, $row->t_terminbeginn, $row->t_terminende);
            $array[$a] = $termine;
            $a++;
        }
        return $array;
    }
    public function querymysqlauswahlId($id)
    {
        $mysql = login();
        $result = $mysql->query("SELECT 
        a.ap_id ,
        t.t_terminbeginn ,
        t.t_terminende ,
        v.v_user_id,
        v.v_termin_id,
        u.u_username
    FROM 
        appointment a
    JOIN 
        termine t ON a.ap_ID = t.ap_id
    LEFT JOIN 
        votes v ON t.t_id = v.v_termin_id
    LEFT JOIN 
        users u ON v.v_user_id = u.u_id
    WHERE 
        a.ap_ID = $id AND v.v_user_id IS NOT NULL;");   
        $array = array();
        $a = 0;
    
        while ($row = $result->fetch_object()) {
            // Hier wird ein assoziatives Array mit den gewünschten Daten erstellt
            $termine = array(
                "ap_id" => $row->ap_id,
                "t_terminbeginn" => $row->t_terminbeginn,
                "t_terminende" => $row->t_terminende,
                "v_user_id" => $row->v_user_id,
                "v_termin_id" => $row->v_termin_id,
                "u_username" => $row->u_username
            );
            // Das assoziative Array wird dem Ausgabearray hinzugefügt
            $array[$a] = $termine;
            $a++;
        }
        return $array;
    }
    
    

    public function querymysqlUsers(){
        $mysql = login();
        $result = $mysql->query("SELECT * FROM users");   
        $array = array();
        $a = 0;

        while($row = $result->fetch_object()){
            $users = new Users($row->u_id, $row->u_username);
            $array[$a] = $users;
            $a++;
        }
        return $array;
    }
    public function querymysqlUserId($id)
    {
        $mysql = login();
        $result = $mysql->query("SELECT * FROM users WHERE u_id = $id");   
        $array = array();
        $a = 0;

        while($row = $result->fetch_object()){
            $users = new Users($row->u_id, $row->u_username);
            $array[$a] = $users;
            $a++;
        }
        return $array;
    }
    public function querymysqlVotes(){
        $mysql = login();
        $result = $mysql->query("SELECT * FROM votes");   
        $array = array();
        $a = 0;

        while($row = $result->fetch_object()){
            $votes = new Votes($row->v_id, $row->v_user_id, $row->v_termin_id);
            $array[$a] = $votes;
            $a++;
        }
        return $array;
    }
    public function querymysqlVotesId($id)
    {
        $mysql = login();
        $result = $mysql->query("SELECT * FROM votes WHERE v_id = $id");   
        $array = array();
        $a = 0;

        while($row = $result->fetch_object()){
            $votes = new Votes($row->v_id, $row->v_user_id, $row->v_termin_id);
            $array[$a] = $votes;
            $a++;
        }
        return $array;
    }
    public function querymysqlcomments(){
        $mysql = login();
        $result = $mysql->query("SELECT * FROM comments");   
        $array = array();
        $a = 0;

        while($row = $result->fetch_object()){
            $comments = new Comments($row->c_id, $row->c_ap_id, $row->c_user_id, $row->c_text, $row->c_timestamp);
            $array[$a] = $comments;
            $a++;
        }
        return $array;
    }
    public function querymysqlcommentsId($id)
    {
        $mysql = login();
        $result = $mysql->query("SELECT * FROM comments WHERE c_ap_id = $id");   
        $array = array();
        $a = 0;

        while($row = $result->fetch_object()){
            $comments = new Comments($row->c_id, $row->c_ap_id, $row->c_user_id, $row->c_text, $row->c_timestamp);
            $array[$a] = $comments;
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
