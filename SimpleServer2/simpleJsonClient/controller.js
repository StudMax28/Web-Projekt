//Starting point for JQuery init
$(document).ready(function () {
    $("#searchResult").hide();
    $("#btn_Search").click(function (e) {
       loaddata($("#seachfield").val());
    });

});

function loaddata(searchterm) {

    $.ajax({
        type: "GET",
        url: "../serviceHandler.php",
        cache: false,
        data: {method: "queryPersonByName", param: searchterm},
        dataType: "json",
        success: function (response) {
            
            $("#noOfentries").val(response.length);
            $("#searchResult").show(1000).delay(1000).hide(1000);
            $("#dynamic").load("../clientParts/detailedInformation.html", function(){
                //alert("Loaded");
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
            headerCell.html("Email");
            row.append(headerCell);

            var headerCell = $("<th />");
            headerCell.html("Phone");
            row.append(headerCell);

            var headerCell = $("<th />");
            headerCell.html("SV-Number");
            row.append(headerCell);

            var headerCell = $("<th />");
            headerCell.html("Department");
            row.append(headerCell);
 
            //Add the data rows.
            for (var i = 0; i < response.length; i++) {
                //Add the data row.
                var row = $(table[0].insertRow(-1));
 
                //Add the data cells.
                var cell = $("<td />");
                cell.html(response[i][0].id);
                row.append(cell);
 
                cell = $("<td />");
                cell.html(response[i][0].firstname + " " + response[i][0].lastname);
                row.append(cell);
 
                cell = $("<td />");
                cell.html(response[i][0].email);
                row.append(cell);

                cell = $("<td />");
                cell.html(response[i][0].phone);
                row.append(cell);

                cell = $("<td />");
                cell.html(response[i][0].svnumber);
                row.append(cell);

                cell = $("<td />");
                cell.html(response[i][0].department);
                row.append(cell);
            }
 
            var dvTable = $("#content");
            dvTable.html("");
            dvTable.append(table);
                /*response.forEach(element => {
                    console.log(element[0].firstname);
                    $("#content").append(element[0].id + " " + element[0].lastname + " " + element[0].firstname + " " + element[0].email + " " + element[0].phone + " " + "<br>");
                });*/
            });
            
            //var rsp = ;
            //$("#content").text(rsp[1].id);
            console.log(response);
        }        
    });
    $.ajax({
        type: "GET",
        url: "../serviceHandler.php",
        cache: false,
        data: {method: "queryPersonBySvNumber", param: searchterm},
        dataType: "json",
        success: function (response) {
            
            $("#noOfentries").val(response.length);
            $("#searchResult").show(1000).delay(1000).hide(1000);
            $("#dynamic").load("../clientParts/detailedInformation.html", function(){
                //alert("Loaded");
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
            headerCell.html("Email");
            row.append(headerCell);

            var headerCell = $("<th />");
            headerCell.html("Phone");
            row.append(headerCell);

            var headerCell = $("<th />");
            headerCell.html("SV-Number");
            row.append(headerCell);

            var headerCell = $("<th />");
            headerCell.html("Department");
            row.append(headerCell);
 
            //Add the data rows.
            for (var i = 0; i < response.length; i++) {
                //Add the data row.
                var row = $(table[0].insertRow(-1));
 
                //Add the data cells.
                var cell = $("<td />");
                cell.html(response[i][0].id);
                row.append(cell);
 
                cell = $("<td />");
                cell.html(response[i][0].firstname + " " + response[i][0].lastname);
                row.append(cell);
 
                cell = $("<td />");
                cell.html(response[i][0].email);
                row.append(cell);

                cell = $("<td />");
                cell.html(response[i][0].phone);
                row.append(cell);

                cell = $("<td />");
                cell.html(response[i][0].svnumber);
                row.append(cell);

                cell = $("<td />");
                cell.html(response[i][0].department);
                row.append(cell);
            }
 
            var dvTable = $("#content");
            dvTable.html("");
            dvTable.append(table);                
            });
            console.log(response);
        }        
    });
}
