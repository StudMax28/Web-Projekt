
<?php
class Comments {
    public $c_id;
    public $c_ap_id;
    public $c_user_id;
    public $c_text;
    public $c_timestamp;
    function __construct($c_id, $c_ap_id, $c_user_id, $c_text, $c_timestamp) {
        $this->c_id = $c_id;
        $this->c_ap_id= $c_ap_id;
        $this->c_user_id=$c_user_id;
        $this->c_text=$c_text;    
        $this->c_timestamp=$c_timestamp;
      }
}
