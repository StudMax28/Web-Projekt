$(document).ready(function () {
    //$("#enddatevote").data("25.04.2024");
    $("#searchResult").hide();
    $("#btn_Search").click(function (e) {
       loaddata($("#seachfield").val());
    });
    $("#btn_post").click(function (e) {
        let appointment = new Appointment();
        appointment.id = null;
        appointment.name = $("#name").val();
        appointment.title = $("#title").val();
        appointment.enddatevote = $("#enddatevote").val();
        appointment.date = $("#date").val();
        appointment.location = $("#location").val();
        appointment.comments = $("#comments").val();
        console.log(appointment);
        postdata(appointment);
     });
     $("#btn_delete").click(function (e) {
        let id = $("#seachfield").val();
        $.ajax({
            type: "DELETE",
            url: "../serviceHandler.php",
            cache: false,
            data: {method: "queryDELETEappointment", param: id},
            dataType: "json",
            success:  function (response){
                console.log("POST 200", response);
            }
        });
     });


    
});
function postdata(postdata) {
    $.ajax({
        type: "POST",
        url: "../serviceHandler.php",
        cache: false,
        data: {method: "queryPOSTappointment", param: postdata},
        dataType: "json",
        success:  function (response){
            console.log("POST 200", response);
        }
    });
}
function loaddata(searchterm) {
    console.log(!searchterm);
    if(!searchterm)
    {
        $.ajax({
            type: "GET",
            url: "../serviceHandler.php",
            cache: false,
            data: {method: "querymysqlappointments"},
            dataType: "json",
            success:  function (response){responsefunc(response)}
        });
    }else{
        $.ajax({
            type: "GET",
            url: "../serviceHandler.php",
            cache: false,
            data: {method: "querymysqlappointmentId", param: searchterm},
            dataType: "json",
            success:  function (response){responsefunc(response)}
        });

    }
}
function responsefunc(response) {
    $("#noOfentries").val(response.length);
    $("#searchResult").show(1000).delay(1000).hide(1000);
    $("#dynamic").load("../clientParts/detailedInformation.html", function(){
    //Create a HTML Table element.
    var table = $("<table />");
    table[0].border = "2";

    //Add the header row.
    var row = $(table[0].insertRow(-1));

    //Add the header cells.
    var headerCell = $("<th />");
    headerCell.html("Id");
    row.append(headerCell);

    var headerCell = $("<th />");
    headerCell.html("Name");
    row.append(headerCell);

    var headerCell = $("<th />");
    headerCell.html("Title");
    row.append(headerCell);

    var headerCell = $("<th />");
    headerCell.html("Enddatevote");
    row.append(headerCell);

    var headerCell = $("<th />");
    headerCell.html("Date");
    row.append(headerCell);

    var headerCell = $("<th />");
    headerCell.html("Location");
    row.append(headerCell);

    var headerCell = $("<th />");
    headerCell.html("Comments");
    row.append(headerCell);

    //Add the data rows.
    for (var i = 0; i < response.length; i++) {
        //Add the data row.
        var row = $(table[0].insertRow(-1));

        //Add the data cells.
    
        var cell = $("<td />");
        cell.html(response[i].id);
        row.append(cell);

        cell = $("<td />");
        cell.html(response[i].name);
        row.append(cell);

        cell = $("<td />");
        cell.html(response[i].title);
        row.append(cell);

        cell = $("<td />");
        cell.html(response[i].enddatevote);
        row.append(cell);

        cell = $("<td />");
        cell.html(response[i].date);
        row.append(cell);

        cell = $("<td />");
        cell.html(response[i].location);
        row.append(cell);

        cell = $("<td />");
        cell.html(response[i].comments);
        row.append(cell);
    }

    var dvTable = $("#content");
    dvTable.html("");
    dvTable.append(table);
    });
    
    console.log(response);
}       

class Appointment{
    constructor(id, name, title, enddatevote, date, location, comments){
        this.id = id;
        this.name = name;
        this.enddatevote = name;
        this.date = date;
        this.location = location;
        this.comments = comments;
    }
}

