<?php
include("./models/appointment.php");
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
