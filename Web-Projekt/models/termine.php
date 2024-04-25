
<?php
class Termine {
    public $t_id;
    public $t_ap_id;
    public $t_terminbeginn;
    public $t_terminende;
    function __construct($t_id, $t_ap_id, $t_terminbeginn, $t_terminende) {
        $this->t_id = $t_id;
        $this->t_ap_id= $t_ap_id;
        $this->t_terminbeginn=$t_terminbeginn;
        $this->t_terminende=$t_terminende;    
      }
}
