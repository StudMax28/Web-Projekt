$(document).ready(function() {
    // Initialisiere Bootstrap DateTimePicker für Startdatum und -zeit
    $('#start-datetimepicker').datetimepicker({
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
      var title = $("#title").val();
      var authorFirstName = $("#author-first-name").val();
      var authorLastName = $("#author-last-name").val();
      var startDate = $("#start-datetimepicker input").val();
      var endDate = $("#end-datetimepicker input").val();
      var location = $("#location").val();
      var comment = $("#comment").val();
      
      if (title !== '' && authorFirstName !== '' && authorLastName !== '' && startDate !== '' && endDate !== '') {
        var appointmentHTML = "<li>" +
                              "<div class='appointment-details'>Title: " + title + "</div>" +
                              "<div class='appointment-details'>Author: " + authorFirstName + " " + authorLastName + "</div>" +
                              "<div class='appointment-details'>Date: " + startDate + "</div>" +
                              "<div class='appointment-details'>Voting Deadline: " + endDate + "</div>" +
                              "<div class='appointment-details'>Location: " + location + "</div>" +
                              "<div class='appointment-details'>Comment: " + comment + "</div>" +
                              "<button class='detail-view'>Detail View</button>" +
                              "<button class='remove'>Remove</button>" +
                              "</li>";
        
        $("#appointment-list").append(appointmentHTML);
        
        // Clear input fields after adding appointment
        $("#title").val('');
        $("#author-first-name").val('');
        $("#author-last-name").val('');
        $("#location").val('');
        $("#comment").val('');
      }
    }
  
    // Event-Handler für das Klicken auf den "Add Appointment" Button
    $("#add").on("click", addAppointment);
  
    // Event-Handler für das Klicken auf den "Remove" Button
    $("#appointment-list").on("click", ".remove", function(){
      $(this).closest('li').remove(); // Entferne das gesamte Appointment
    });

    // Event-Handler für das Klicken auf den "Detail View" Button
    $("#appointment-list").on("click", ".detail-view", function(){
      // Hier könntest du die Logik implementieren, um die Detailansicht des Appointments anzuzeigen
      // Zum Beispiel könntest du ein Modal öffnen oder zu einer anderen Seite navigieren

      // Beispiel: Öffne ein Modal mit den Details des Appointments
      var appointmentDetails = $(this).closest('li').html(); // HTML-Inhalt des ausgewählten Appointments
      $('#appointmentDetailModal .modal-body').html(appointmentDetails); // Fülle das Modal mit den Details

      // Verstecke die "Remove" und "Detail View" Buttons im Modal
      $('#appointmentDetailModal .remove').hide();
      $('#appointmentDetailModal .detail-view').hide();

      $('#appointmentDetailModal').modal('show'); // Öffne das Modal
    });

    // Event-Handler für das Klicken auf den "Kommentar hinterlassen" Button im Modal
    $('#appointmentDetailModal #submitComment').on('click', function() {
      var userName = $('#appointmentDetailModal #userName').val();
      var userComment = $('#appointmentDetailModal #userComment').val();
      
      if (userName !== '' && userComment !== '') {
        // Hier kannst du den Kommentar verarbeiten, z.B. an den Server senden
        console.log("Name:", userName);
        console.log("Kommentar:", userComment);
      } else {
        // Gib eine Fehlermeldung aus, falls ein Feld leer ist
        alert("Bitte geben Sie Ihren Namen und Ihren Kommentar ein.");
      }
    });
});
