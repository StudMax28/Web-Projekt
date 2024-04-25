
<?php
class Votes {
    public $v_id;
    public $v_user_id;
    public $v_termin_id;
    function __construct($v_id, $v_user_id, $v_termin_id) {
        $this->v_id = $v_id;
        $this->v_user_id= $v_user_id;
        $this->v_termin_id=$v_termin_id;  
      }
}
