
<?php
class Appointment {
    public $id;
    public $name;
    public $title;
    public $enddatevote;
    public $date;
    public $location;
    public $comments;




    function __construct($id, $name, $title, $enddatevote, $date, $location, $comments) {
        $this->id = $id;
        $this->title= $title;
        $this->name= $name;
        $this->enddatevote=$enddatevote;
        $this->date=$date;
        $this->location=$location;
        $this->comments=$comments;
      }
}
