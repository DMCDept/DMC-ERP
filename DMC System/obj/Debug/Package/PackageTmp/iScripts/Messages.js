$(document).ready(
    function () {
        var url = window.location.pathname;

        var processid = url.split('/');

        if (processid.length === 4) {
            jQuery('#inputProcessID').val(processid[3]);
            GetMessages();
            GetDetails();
        }
    }
);


$('#buttonProcessID').click(
    function () {
        GetMessages();
        GetDetails();
    }
);

function GetMessages() {

    var ProcessID;
    if (jQuery("#inputProcessID").val() !== "")
        ProcessID = jQuery("#inputProcessID").val();
    else
        return;

    var data = "{ProcessID:" + ProcessID + "}";

    var serv = "/iServices/Message.asmx/Messages";

    jQuery.ajax(
        {
            type: "POST",
            url: serv,

            data: data,
            contentType: "application/json; charset=utf-8",
            dataType: "json",
            async: "false",
            timeout: 6000000,
            //cache: "false",
            success: function (response) {
                ShowMessageData(response.d);
            },
            error: function (response) {
                ShowMessage(response.error);
            }
        });
};

function GetDetails() {

    var ProcessID;
    if (jQuery("#inputProcessID").val() !== "")
        ProcessID = jQuery("#inputProcessID").val();
    else
        return;

    var ViewError = $("#checkboxViewError").is(':checked');

    var data = "{ProcessID:" + ProcessID + ", ViewError: " + ViewError + "}";

    var serv = "/iServices/Message.asmx/Messages_Details";

    jQuery.ajax(
        {
            type: "POST",
            url: serv,

            data: data,
            contentType: "application/json; charset=utf-8",
            dataType: "json",
            async: "false",
            timeout: 6000000,
            //cache: "false",
            success: function (response) {
                ShowDetails(response.d);
            },
            error: function (response) {
                ShowMessage(response.error);
                jQuery("#tbodyResult").html("");
            }
        });
};


function ShowDetails(result) {

    var rows = jQuery.parseJSON(result);

    var tablerows;

    if (rows.length === 0)
        jQuery("#tbodyResult").html("");

    for (i = 0; i < rows.length; ++i)
    {
        var row = rows[i];
        tablerows += "<tr>";
        
        tablerows += "<td>" + row["DetailID"] + "</td>";

        var Hint = row["Hint"];
        tablerows += "<td><span class=\"label ";

        if (Hint === "Hint")
            tablerows += "label-info";
        else if (Hint === "Error")
            tablerows += "label-danger";
        else if (Hint === "Success")
            tablerows += "label-success";
        else if (Hint === "Sucess")
            tablerows += "label-success";
        else
            tablerows += "label-danger";
        

        tablerows += "\">";
        tablerows += Hint;
        tablerows += "</span></td>";

        tablerows += "<td>" + row["Message"] + "</td>"; 
        tablerows += "</tr>";
    }

    jQuery("#tbodyResult").html(tablerows);

};


function ShowMessageData(result) {

    var row = jQuery.parseJSON(result);
    
    if (row.length === 1) {
        row = row[0];
        row = jQuery.parseJSON(result);
        var t = row[0]['UserName'];
        jQuery('#pUserName').text(t);
        jQuery('#pDateTime').text(row[0]['ProcessDateTime']);
    }
    else {
        jQuery('#pUserName').text("");
        jQuery('#pDateTime').text("");
    }
    

};


function ShowMessage(message)
{
    alert(message);
};