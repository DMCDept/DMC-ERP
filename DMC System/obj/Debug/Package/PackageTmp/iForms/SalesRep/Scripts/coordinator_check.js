jQuery(window).ready(
    function () {
        InitCoordinatorCheck();
    }
);      
//QRY
function CoordinatorCheckQry() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);


    var argument = [];
    argument.push('');//ContactQID   
    argument.push('');//SpatialDateTime
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Cnt/Contact_Spatial.asmx/iCnt_Contact_Spatial_Sp_Qry";
    $.ajax(
        {
            type: "POST",
            url: srv,
            data: datastr,
            contentType: "application/json; charset=utf-8",
            dataType: "json",
            //async: "true",
            //cache: "false",
            success: function (response) {
                ShowCoordinatorCheck(response.d);
                ViewCoordinatorCheck(response.d)
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divCoordinatorCheck", "before");
            }
        });

}
function ShowCoordinatorCheck(result) {

    var rows = JSON.parse(result);

    var TotalRecord = jQuery('#btnTotalRecordsNo').html();
    jQuery('#btnTotalRecordsNo').html('');
    var Records = jQuery('#btnRecordsNo').html();
    jQuery('#btnRecordsNo').html('');
    var Result = jQuery('#btnResultOfRecords').html();
    jQuery('#btnResultOfRecords').html('');

    var msg = rows.iMessage;
    var cls = rows.iClass;


    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divCoordinatorCheck", "before");
        return;
    }

    var tRecordsNo = rows.TotalRecordsNo;
    var tRecords = rows.RecordsNo;
    var tResult = rows.ResultOfRecords;


    $('#btnTotalRecordsNo').append(tRecordsNo);
    $('#btnRecordsNo').append(tRecords);
    $('#btnResultOfRecords').append(tResult);

}
function ViewCoordinatorCheck(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;
    jQuery('#tbodySalesRep').html('');

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divCoordinatorCheck", "before");
        return;
    }

    var rownumber = 1;

    var rowdetails = '';

    for (c = 0; c < rows.iData.length; ++c) {

        let row = rows.iData[c];
        let iQID = row["iQID"];
        let Name = row["ContactQID_Name"];
        let DateTime = row["DateTime"];
        let Confirmed = row["Confirmed"];
        let LocationName = row["LocationName"];
        let Distance = row["Distance"];
        let Information = row["Information"];
        let ContactLongitude = row["ContactLongitude"];
        if (ContactLongitude === '') {
            ContactLongitude = 0;
        }
        var ContactLatitude = row["ContactLatitude"];
        if (ContactLatitude === '') {
            ContactLatitude = 0;
        }
        var LocationLongitude = row["LocationLongitude"];
        var LocationLatitude = row["LocationLatitude"];
        
        rowdetails += '<tr class="align-content-center" id="' + iQID + '-tr">';
        rowdetails += '<td class="text-nowrap text-center align-middle" scope="row">' + rownumber + '</td>';

        rowdetails += '<td class="align-middle" id ="' + iQID + '-NameField">' + Name + '</td>';
        rowdetails += '<td class="align-middle" id ="' + iQID + '-DateTimeField">' + DateTime + '</td>';
        rowdetails += '<td class="align-middle" id ="' + iQID + '-LocationNameField">' + LocationName + '</td>';
        rowdetails += '<td class="align-middle" id ="' + iQID + '-ConfirmedField">' + Confirmed + '</td>';
        
        rowdetails += '<td class="text-center">';
        //table row Controls
        rowdetails += '<a class="btn btn-info waves-effect waves-light btn-sm btn-circle m-2" name="' + ContactLatitude + ',' + ContactLongitude + '-' + LocationLatitude + ',' + LocationLongitude + '-' + LocationName + '-' + Distance + '-' + Information + '-' + DateTime + '" onclick="getLocation(this.name);" data-toggle="modal" data-target=".bs-addDef-modal-lg"><i class="ti-pencil-alt"></i></a>';
        //end table row
        rowdetails += '</td>';

        rownumber++;
        rowdetails += '</tr>';
    }
    $('#tbodyCoordinatorCheck').append(rowdetails);
}

//get Location
function getLocation(loction) {

    

    let src1 = "https://maps.google.com/maps?q=<!L>&hl=en&z=14&output=embed";
    let src2 = "https://maps.google.com/maps?q=<!T>&hl=en&z=14&output=embed";
    let Locat = loction;
    let splitLocation = Locat.split("-");
    let autoLoction = splitLocation[0];
    let manualLoction = splitLocation[1];
    let LocationName = splitLocation[2];
    let Distance = splitLocation[3];
    let Information = splitLocation[4];
    let DateTime = splitLocation[5] + '-' + splitLocation[6] + '-' + splitLocation[7];

    $('#Location').val(LocationName);
    $('#Distance').val(Distance);
    $('#FullAdress').val(Information);
    $('#DateTime').val(DateTime);

    if (manualLoction === "0,0") {
        $('#UserLocation').append("No Data to provide");
    } else {
        let L;
        L = src1.replace("<!L>", manualLoction);
        $('#GPSlocation').attr('src', L);
    }
    if (autoLoction === "0,0") {
        $("#UserLocationDiv").html("<h4>No Data Provided</h4> ");
    } else {
       
        let t;
        t = src2.replace("<!T>", autoLoction);
        $('#UserLocation').attr('src', t);
    }
    
}

//init
function InitCoordinatorCheck() {

    var url = "/iServices/Utilities/Encryption.asmx/GetCredential";
    ShowProgressSmall("#divPreloader");
    $.ajax(
        {
            type: "POST",
            url: url,
            //data: data,
            contentType: "application/json; charset=utf-8",
            dataType: "json",
            //async: "true",
            //cache: "false",
            success: function (response) {
                CoordinatorCheckQry();
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#loginform", "after");
                jQuery('#divShowProgress').remove();
            }
        });
}