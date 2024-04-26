
$(document).ready(function () {
    //$("#enddatevote").data("25.04.2024");
    loaddata();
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
function loaddata() {
        $.ajax({
            type: "GET",
            url: "../serviceHandler.php",
            cache: false,
            data: {method: "querymysqlappointments"},
            dataType: "json",
            success:  function (response){
                data = response;
                var dynamicList = $("<div></div>");

                    for (var a = 0; a < response.length; a++) {
                        var listItem = $("<button class='collapsible'></button>");
                        listItem.html("<strong>" + response[a].title + "</strong> - " + response[a].location + " - " + response[a].date + " - " + response[a].enddatevote);
                        //listItem.data("id", response[a].id); // Speichern der ID im Listenelement-Datensatz
                        dynamicList.append(listItem);

                        var content = $("<div class='content' id='"+response[a].id+"'><p></p></div>");
                        loadappointmentdetails(response[a]);
                        dynamicList.append(content);
                    }

                    $(document).ready(function() {
                        $(".collapsible").click(function() {
                            var content = $(this).next(".content");
                            if (content.css("max-height") !== "0px") {
                                content.css("max-height", "0px");
                            } else {
                                $(".content").css("max-height", "0px"); // Alle anderen Inhalte schließen
                                content.css("max-height", content.prop("scrollHeight") + "px");
                            }
                        });
                    });

                    $("#dynamic").append(dynamicList);
                    $("#dynamic").show();
            },
            error: function(){
            $("#ausgabe").css("color", "red");
            $("#ausgabe").css("font-style", "italic");
            $("#ausgabe").css("text-align", "center");
            $("#ausgabe").text("an error occurred");
            }
        });
}
function loadappointmentdetails(id){
    $.ajax({
        type: "GET",
        url: "../serviceHandler.php",
        cache: false,
        data: {method: "querymysqlterminId", param: id.id},
        dataType: "json",
        success:  function (termine){
            //console.log(termine);
        
            $.ajax({
                type: "GET",
                url: "../serviceHandler.php",
                cache: false,
                data: {method: "querymysqlUsers"},
                dataType: "json",
                success:  function (user){    
                $.ajax({
                    type: "GET",
                    url: "../serviceHandler.php",
                    cache: false,
                    data: {method: "querymysqlauswahlId", param: id.id},
                    dataType: "json",
                    success:  function (datavotes){
                    
                    //console.log("Datavotes" + datavotes);
                    //console.log("Datavotes" + datavotes[0].v_termin_id);
                    // Erstelle ein HTML-Tabellenelement.
                    var table = $("<table />").addClass("table");
                    table[0].border = "2";

                    // Füge die Kopfzeile hinzu.
                    var headerRow = $("<tr></tr>");
                    
                    // Array für die Kopfzeilen initialisieren
                    var headerCells = [""];
                    for(var i = 0;i<termine.length;i++){
                        headerCells.push(termine[i].t_terminbeginn + "<br>-<br>" +termine[i].t_terminende);
                    }

                    $.each(headerCells, function(index, value) {
                        var headerCell = $("<th />").html(value);
                        headerRow.append(headerCell);
                    });
                    table.append(headerRow);
                    
                    // Objekt zum Zählen der eindeutigen Benutzer-IDs
                    var uniqueUsers = {};

                    // Durchlaufe das JSON und zähle die eindeutigen Benutzer-IDs
                    for (var i = 0; i < datavotes.length; i++) {
                    var userId = datavotes[i].v_user_id;
                    uniqueUsers[userId] = true; // Füge die Benutzer-ID als Eigenschaft zum Objekt hinzu
                    }

                    // Berechne die Anzahl der eindeutigen Benutzer
                    var numberOfUsers = Object.keys(uniqueUsers).length;
                    for (var i = 0; i < numberOfUsers; i++) {
                        var rowData = termine[i];
                        var dataRow = $("<tr></tr>");

                        var dataCells = ["<strong>"+ user[Object.keys(uniqueUsers)[i]-1].u_name +"</strong>"];
                        var dataauswahlzrtminr = datavotes;

                        //console.log(datavotes);
                        for (var a = 0; a < termine.length; a++) {
                            var matchFound = false;
                            for (var x = 0; x < dataauswahlzrtminr.length; x++) {
                                    /*console.log("Termine ID:", termine[a].t_id);
                                    console.log("Datavotes Termin ID:", dataauswahlzrtminr[x].v_termin_id);
                                    console.log("datavotes[x].v_user_id", dataauswahlzrtminr[x].v_user_id);
                                    console.log("user[Object.keys(uniqueUsers)[i] -1].u_id:", user[Object.keys(uniqueUsers)[i] -1].u_id);*/
                                    if (dataauswahlzrtminr[x].v_user_id === user[Object.keys(uniqueUsers)[i] -1].u_id) {
                                        //console.log("IST GLEICH:");
                                        if (termine[a].t_id === dataauswahlzrtminr[x].v_termin_id) {
                                            //console.log("CHECKBOX CHECKED:");
                                            dataCells.push("<input type='checkbox' checked disabled>");
                                            //console.log(dataauswahlzrtminr[x]);
                                            dataauswahlzrtminr[x].v_user_id = null;
                                            matchFound = true;
                                            break;
                                        }else {
                                            dataCells.push("<input type='checkbox' disabled>");
                                            //console.log("CHECKBOX NICHT CHECKED:");
                                            //console.log(dataauswahlzrtminr[x]);                                    
                                            matchFound = true;
                                            break;
                                        } 
                                    } 
                            }
                            if (!matchFound) {
                                //console.log("BAUT CHECKBOX weil matchfound false:")
                                dataCells.push("<input type='checkbox' disabled>");
                            }
                        }
                        $.each(dataCells, function(index, value) {
                            var cell = $("<td />").html(value);
                            dataRow.append(cell);
                        });

                        table.append(dataRow);
                    }
                    var dataRow = $("<tr></tr>");
                    var dataCells = ["<input placeholder='Name'id='eingabe"+id.id+"'>"];
                    for (var a = 0; a < termine.length; a++) {
                        dataCells.push("<input type='checkbox' id='"+ id.id + a +"'>");
                    }
                    $.each(dataCells, function(index, value) {
                        var cell = $("<td />").html(value);
                        dataRow.append(cell);
                    });

                    table.append(dataRow);
                    $("#"+id.id).append(table);
                    var commentdiv = $("<div />");
                    
                    commentdiv.append("<button type='submit' class='btn btn-primary'id='btnvote"+ id.id +"'>Vote abschicken</button>");
                    console.log("hier gehts vor ready function");
                    $(document).ready(function() {
                        $("#btnvote"+ id.id).on("click", function(){
                            console.log("hier gehts click");
                            for(var a = 0; a < termine.length; a++){
                                console.log("hier gehts1");
                                var wert = $("#"+id.id + a).is(":checked");
                                var vote = new Votes();
                                vote.v_id = null;                               
                                //console.log(wert);
                                if(wert === true){
                                    vote.v_termin_id = termine[a].t_id;
                                    //noch überprüfen
                                    console.log("termin"+termine[a].t_id);
                                    console.log(vote.v_termin_id);
                                    var name = $("#eingabe"+id.id).val();
                                    var namezahl = null;
                                    for(var k = 0;k<user.length;k++){
                                        if(name === user[k].u_name){
                                            namezahl = user[k].u_id;
                                        }
                                    }
                                    console.log("hier gehts");
                                    var username = new Users();
                                    /*if(namezahl === null){
                                        console.log(namezahl);
                                        username.u_id = null;
                                        username.u_name = name;
                                        console.log(username);
                                        $.ajax({
                                            type: "POST",
                                            url: "../serviceHandler.php",
                                            cache: false,
                                            data: {method: "queryPOSTuser", param: username},
                                            dataType: "json",
                                            success:  function (response){
                                                console.log("POST 200", response);
                                                console.log("in der complete");     
                                                $(document).ready(function() {
                                                    console.log("in der complete ready"); 
                                                    $.ajax({
                                                        type: "GET",
                                                        url: "../serviceHandler.php",
                                                        cache: false,
                                                        data: {method: "querymysqlUsers"},
                                                        dataType: "json",
                                                        success:  function (response){   
                                                            console.log("success get", response);                                                         
                                                            for(var k = 0;k<response.length;k++){
                                                                if(username.u_name === response[k].u_name){
                                                                    namezahl = response[k].u_id;
                                                                    console.log(namezahl);

                                                                }
                                                            }
                                                            user = response;  
                                                            console.log(user);
                                                            $(document).ready(function() {
                                                                //console.log(namezahl);
                                                                console.log(vote.v_termin_id);
                                                                vote.v_user_id = namezahl;
                                                                console.log("ready in ready function vor post");
                                                                console.log(vote);
                                                                $.ajax({
                                                                    type: "POST",
                                                                    url: "../serviceHandler.php",
                                                                    cache: false,
                                                                    data: {method: "queryPOSTvotes", param: vote},
                                                                    dataType: "json",
                                                                    success:  function (response){
                                                                        console.log("POST 200", response);                                    
                                                                    }
                                                                });
                                                            });                                 
                                                        }
                                                    });
                                                    console.log("letztein ready function");     
                                                }); 
                                                console.log("vor in success ready function vor post");                                   
                                            }
                                        });
                                        console.log("vor ready im if function vor post");
                                    }*/
                                    console.log("vor ready function vor post");
                                    $(document).ready(function() {
                                        //console.log(namezahl);
                                        vote.v_user_id = namezahl;
                                        console.log("ready function vor post");
                                        console.log(vote);
                                        $.ajax({
                                            type: "POST",
                                            url: "../serviceHandler.php",
                                            cache: false,
                                            data: {method: "queryPOSTvotes", param: vote},
                                            dataType: "json",
                                            success:  function (response){
                                                console.log("POST 200", response);                                    
                                            }
                                        });
                                    });
                                }
                            }
                            //console.log(arr);
                            /**/
                            
                        });
                    });

                    commentdiv.append("<input type='email' class='form-control' placeholder='Kommentar Name' id='commentname"+ id.id +"'><br>");
                    commentdiv.append("<textarea class='form-control' rows='2' placeholder='Kommentar' id='kommausgabe"+id.id+"' style='width:100%'>");
                    commentdiv.append("<button type='submit' class='btn btn-primary' id='btncomment"+ id.id +"'>Kommentar abschicken</button>");
                    //console.log("#btncomment"+ id.id);
                    $(document).ready(function() {
                        $("#btncomment"+ id.id).on("click", function(){
                            var commentvar = new Comments();
                            commentvar.c_id = null;
                            commentvar.c_ap_id = id.id;
                            commentvar.c_user_id = $("#commentname"+ id.id).val();
                            commentvar.c_text = $("#kommausgabe"+id.id).val();
                            var today = new Date();
                            var date = today.getFullYear()+'-'+(today.getMonth()+1)+'-'+today.getDate();
                            var time = today.getHours() + ":" + today.getMinutes() + ":" + today.getSeconds();
                            var dateTime = date+' '+time;
                            commentvar.c_timestamp = dateTime;
                            console.log(commentvar);
                            $.ajax({
                                type: "POST",
                                url: "../serviceHandler.php",
                                cache: false,
                                data: {method: "queryPOSTcomment", param: commentvar},
                                dataType: "json",
                                success:  function (response){
                                    console.log("POST 200", response);
                                    
                                },
                                complete: function(){
                                    /*commentdiv.append("<p>Kommentare:<br></p>");
                                    $.ajax({
                                        type: "GET",
                                        url: "../serviceHandler.php",
                                        cache: false,
                                        data: {method: "querymysqlcommentsId", param: id.id},
                                        dataType: "json",
                                        success:  function (comment){
                                        for (var a = 0; a < comment.length; a++) {
                                            commentdiv.append("<p>"+ comment[a].c_user_id+ " am " + comment[a].c_timestamp + ": "+ comment[a].c_text +"<br></p>");
                                        }
                                    }});*/
                                }
                            });
                        });
                    });
                    commentdiv.append("<p>Kommentare:<br></p>");
                    $.ajax({
                        type: "GET",
                        url: "../serviceHandler.php",
                        cache: false,
                        data: {method: "querymysqlcommentsId", param: id.id},
                        dataType: "json",
                        success:  function (comment){
                        for (var a = 0; a < comment.length; a++) {
                            commentdiv.append("<p>"+ comment[a].c_user_id+ " am " + comment[a].c_timestamp + ": "+ comment[a].c_text +"<br></p>");
                        }
                    }});
                    $("#"+id.id).append(commentdiv);
                }});
            
        }});
        }
    });

}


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

