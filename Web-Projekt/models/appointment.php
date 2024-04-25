
<?php
class Appointment {
    public $id;
    public $title;
    public $enddatevote;
    public $date;
    public $location;
    function __construct($id, $title, $location, $date, $enddatevote) {
        $this->id = $id;
        $this->title= $title;
        $this->location=$location;
        $this->date=$date;        
        $this->enddatevote=$enddatevote;
      }
}
