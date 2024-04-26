$(document).ready(function() {
  // Initialisiere Bootstrap DateTimePicker für Startdatum und -zeit
  $('#start-datetimepicker1').datetimepicker({
    format: 'YYYY-MM-DD HH:mm',
    icons: {
      time: 'far fa-clock',
      date: 'far fa-calendar',
      up: 'fas fa-chevron-up',
      down: 'fas fa-chevron-down',
      previous: 'fas fa-chevron-left',
      next: 'fas fa-chevron-right',
      today: 'fas fa-calendar-day',
      clear: 'far fa-trash-alt',
      close: 'fas fa-times'
    }
  });

  $('#start-datetimepicker2').datetimepicker({
    format: 'YYYY-MM-DD HH:mm',
    icons: {
      time: 'far fa-clock',
      date: 'far fa-calendar',
      up: 'fas fa-chevron-up',
      down: 'fas fa-chevron-down',
      previous: 'fas fa-chevron-left',
      next: 'fas fa-chevron-right',
      today: 'fas fa-calendar-day',
      clear: 'far fa-trash-alt',
      close: 'fas fa-times'
    }
  });

  $('#start-datetimepicker3').datetimepicker({
    format: 'YYYY-MM-DD HH:mm',
    icons: {
      time: 'far fa-clock',
      date: 'far fa-calendar',
      up: 'fas fa-chevron-up',
      down: 'fas fa-chevron-down',
      previous: 'fas fa-chevron-left',
      next: 'fas fa-chevron-right',
      today: 'fas fa-calendar-day',
      clear: 'far fa-trash-alt',
      close: 'fas fa-times'
    }
  });

  // Initialisiere Bootstrap DateTimePicker für Enddatum und -zeit
  $('#end-datetimepicker').datetimepicker({
    format: 'YYYY-MM-DD HH:mm',
    icons: {
      time: 'far fa-clock',
      date: 'far fa-calendar',
      up: 'fas fa-chevron-up',
      down: 'fas fa-chevron-down',
      previous: 'fas fa-chevron-left',
      next: 'fas fa-chevron-right',
      today: 'fas fa-calendar-day',
      clear: 'far fa-trash-alt',
      close: 'fas fa-times'
    }
  });

  // Funktion zum Hinzufügen eines neuen Appointments
  function addAppointment() {
    // Zeige das Hinzufügen-Modal
    $('#addAppointmentModal').modal('show');
  }

  // Event-Handler für das Klicken auf den "Add Appointment" Button
  $("#add").on("click", addAppointment);

  // Event-Handler für das Klicken auf den "Submit" Button im Hinzufügen-Modal
  $('#submit').on('click', function() {
    // Daten aus den Formularfeldern abrufen
    var title = $("#title").val();
    var location = $("#location").val();
    var startDate1 = $("#start-datetimepicker1 input").val();
    var startDate2 = $("#start-datetimepicker2 input").val();
    var startDate3 = $("#start-datetimepicker3 input").val();
    var endDate = $("#end-datetimepicker input").val();

    var data = {
      title: title,
      location: location,
      startDate1: startDate1,
      startDate2: startDate2,
      startDate3: startDate3,
      endDate: endDate
    };


    $('#submit-comment-modal').click(function() {

      var commentText = $('#comment-text').val();
      var commentUserId = $('#comment-username').val();

      // if (commentText && commentUserId) {
          var newComment = new Comments(null, 1, commentUserId, commentText, 1);
          
          postdata(newComment);
      //} else {
          
          //alert("Bitte geben Sie Ihren Benutzernamen und Ihren Kommentar ein.");
      //}
  });

  function postdata(postdata) {
    $.ajax({
      type: "POST",
      url: "../serviceHandler.php",
      cache: false,
      data: {method: "queryPOSTcomment", param: postdata},
      dataType: "json",
      success:  function (response){
        
        if(response && response.success) {
          
          var newComment = $('<div>').html('<span style="font-weight: bold;">' + response.comment.c_user_id + '</span>: ' + response.comment.c_text);
          $('#appointmentDetailModal .appointment-details').append(newComment);
          // Eingabefelder im Kommentar-Modal leeren
          $('#comment-username').val('');
          $('#comment-text').val('');
          // Schließen Sie das Kommentar-Modal
          $('#commentModal').modal('hide');
        } else {
          // Fehler behandeln, falls erforderlich
          console.error("Fehler beim Hinzufügen des Kommentars.");
        }
      }
    });
  }

    // Überprüfen, ob mindestens zwei von drei Startdatums-Optionen ausgewählt wurden
    if ((startDate1 !== '' && startDate2 !== '') || (startDate1 !== '' && startDate3 !== '') || (startDate2 !== '' && startDate3 !== '')) {
      if (title !== '' && location !== '' && endDate !== '') {
        var appointmentHTML = "<li>" +
          "<div class='appointment-details'>Title: " + title + "</div>" +
          "<div class='appointment-details'>Option 1: " + startDate1 + " <span class='option1-votes' data-votes='0' data-voters=''>0 Votes</span></div>" +
          "<div class='appointment-details'>Option 2: " + startDate2 + " <span class='option2-votes' data-votes='0' data-voters=''>0 Votes</span></div>" +
          "<div class='appointment-details'>Option 3: " + startDate3 + " <span class='option3-votes' data-votes='0' data-voters=''>0 Votes</span></div>" +
          "<div class='appointment-details'>Voting Deadline: " + endDate + "</div>" +
          "<div class='appointment-details'>Location: " + location + "</div>" +
          "<button class='detail-view'>Detail View</button>" +
          "<button class='remove'>Remove</button>" +
          "</li>";

        $("#appointment-list").append(appointmentHTML);


        $("#title").val('');
        $("#location").val('');


        $('#addAppointmentModal').modal('hide');
      } else {

        alert("Bitte füllen Sie alle Felder aus.");
      }
    } else {
      alert("Bitte wählen Sie mindestens zwei Optionen für Datum und Uhrzeit aus.");
    }
  });

  // Event-Handler für das Klicken auf den "Remove" Button
  $("#appointment-list").on("click", ".remove", function() {
    $(this).closest('li').remove();
  });

  // Event-Handler für das Klicken auf den "Detail View" Button
  $("#appointment-list").on("click", ".detail-view", function() {
    // Öffne ein Modal mit den Details des Appointments
    var appointmentDetails = $(this).closest('li').html();
    $('#appointmentDetailModal .modal-body').html(appointmentDetails);

    // Verstecke die "Remove" und "Detail View" Buttons im Modal
    $('#appointmentDetailModal .remove').hide();
    $('#appointmentDetailModal .detail-view').hide();

    // Überprüfe, ob die Votes bereits hinzugefügt wurden
    if ($('#appointmentDetailModal .option1-votes').length === 0) {
      // Füge die Votes zur Detailansicht hinzu
      $('#appointmentDetailModal .appointment-details:contains("Option 1")').append(' <span class="option1-votes" data-votes="0" data-voters="">0 Votes</span>');
      $('#appointmentDetailModal .appointment-details:contains("Option 2")').append(' <span class="option2-votes" data-votes="0" data-voters="">0 Votes</span>');
      $('#appointmentDetailModal .appointment-details:contains("Option 3")').append(' <span class="option3-votes" data-votes="0" data-voters="">0 Votes</span>');
    }

    $('#appointmentDetailModal').modal('show');
  });

  // Event-Handler für das Klicken auf den "Kommentieren" Button
  $('#submit-comment').on('click', function() {
    // Öffne das Kommentarmodal
    $('#commentModal').modal('show');
  });




  // Event-Handler für das Klicken auf den "Voten" Button im Detailansicht-Modal
  $('#submit-vote').on('click', function() {
    // Öffnen des Modal-Fensters für die Auswahl der Datumsoptionen
    $('#voteModal').modal('show');
  });

  // Event-Handler für das Klicken auf den "Auswahl bestätigen" Button im Abstimmungs-Modal
  $('#confirm-vote').on('click', function() {
    // Verarbeiten der ausgewählten Optionen
    var option1Selected = $('#option1').is(':checked');
    var option2Selected = $('#option2').is(':checked');
    var option3Selected = $('#option3').is(':checked');
    
    // Benutzernamen abrufen
    var userName = $('#vote-username').val();

    // Hier kann man die Logik implementieren, um mit den ausgewählten Optionen fortzufahren
    console.log('Option 1 ausgewählt:', option1Selected);
    console.log('Option 2 ausgewählt:', option2Selected);
    console.log('Option 3 ausgewählt:', option3Selected);
    
    // Zählt die Votes und aktualisiere die Anzeige in der Detailansicht
    if (option1Selected) {
      var currentVotes = parseInt($('#appointmentDetailModal .option1-votes').data('votes'));
      var voters = $('#appointmentDetailModal .option1-votes').data('voters');
      $('#appointmentDetailModal .option1-votes').data('votes', currentVotes + 1);
      $('#appointmentDetailModal .option1-votes').data('voters', voters + ',' + userName);
      $('#appointmentDetailModal .option1-votes').text(currentVotes + 1 + ' Votes: ' + voters);
    }
    if (option2Selected) {
      var currentVotes = parseInt($('#appointmentDetailModal .option2-votes').data('votes'));
      var voters = $('#appointmentDetailModal .option2-votes').data('voters');
      $('#appointmentDetailModal .option2-votes').data('votes', currentVotes + 1);
      $('#appointmentDetailModal .option2-votes').data('voters', voters + ',' + userName);
      $('#appointmentDetailModal .option2-votes').text(currentVotes + 1 + ' Votes: ' + voters);
    }
    if (option3Selected) {
      var currentVotes = parseInt($('#appointmentDetailModal .option3-votes').data('votes'));
      var voters = $('#appointmentDetailModal .option3-votes').data('voters');
      $('#appointmentDetailModal .option3-votes').data('votes', currentVotes + 1);
      $('#appointmentDetailModal .option3-votes').data('voters', voters + ',' + userName);
      $('#appointmentDetailModal .option3-votes').text(currentVotes + 1 + ' Votes: ' + voters);
    }

    $('#voteModal').modal('hide');
  });
});


class Appointment{
  constructor(id, title, location, date, enddatevote){
      this.id = id;
      this.title = title;
      this.enddatevote = enddatevote;
      this.date = date;
      this.location = location;
  }
}
class Termine{
  constructor(t_id, t_ap_id, t_terminbeginn, t_terminende){
      this.t_id = t_id;
      this.t_ap_id = t_ap_id;
      this.t_terminbeginn = t_terminbeginn;
      this.t_terminende = t_terminende;
  }
}
class Users{
  constructor(u_id, u_name){
      this.u_id = u_id;
      this.u_name = u_name;
  }
}
class Votes{
  constructor(v_id, v_user_id, v_termin_id){
      this.v_id = v_id;
      this.v_user_id = v_user_id;
      this.v_termin_id = v_termin_id;
  }
}
class Comments{
  constructor(c_id, c_ap_id, c_user_id, c_text, c_timestamp){
      this.c_id = c_id;
      this.c_ap_id = c_ap_id;
      this.c_user_id = c_user_id;
      this.c_text = c_text;
      this.c_timestamp = c_timestamp;
  }
}
