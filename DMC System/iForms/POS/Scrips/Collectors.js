jQuery(window).ready(
    function () {
        InitCollector();

        $('#SelectCustomer').select2({
            dropdownParent: $('#exampleModal')
        });

    }
);

//Qry
function Collector_Qry() {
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

    argument.push('');// iQID

    let Top = "Top " + jQuery('#inputTop').val();
    argument.push(Top);//Top
    argument.push('');//Where
    let Keyword = jQuery('#inputSearch').val();
    argument.push(Keyword);//Keyword
    var Order = 'Order By [IUID]';
    argument.push(Order);//Order


    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Pos/Collectors.asmx/POS_Collectors_Sp_Qry";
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
                ShowCollector(response.d);
                ShowCollectorResults(response.d);

            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divCollector", "before");
            }
        });


}
function clear_Qry() {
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
    
    argument.push('');// iQID
    jQuery('#inputTop').val('100');
    argument.push('');//Top
    argument.push('');//Where
    jQuery('#inputSearch').val('');
    argument.push('');//Keyword
    var Order = 'Order By [IUID]';
    argument.push(Order);//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Pos/Collectors.asmx/POS_Collectors_Sp_Qry";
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
                ShowCollector(response.d);
                ShowCollectorResults(response.d);

            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divCollector", "before");
            }
        });


}

function ShowCollector(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;
    jQuery('#tbodyCollectors').html('');

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divCollectors_Grid", "before");
        return;
    }

    formLbl = $('#FormLbl').text('Update');
    var rownumber = 1;

    var rowdetails = '';
    for (c = 0; c < rows.iData.length; ++c) {

        var row = rows.iData[c];
        var iQID = row["iQID"];
        var iUID = row["iUID"];
        var Name = row["Name"];

        rowdetails += '<tr class="align-content-center" id="' + iQID + '-tr">';
        rowdetails += '<td class="text-nowrap text-center align-middle" scope="row">' + rownumber + '</td>';
        rowdetails += '<td class="align-middle" id ="' + iQID + '-iUIDField">' + iUID + '</td>';
        rowdetails += '<td class="align-middle" id ="' + iQID + '-NameField">' + Name + '</td>';
        rowdetails += '<td class="text-center">';
        //table row Controls
        rowdetails += '<a class="btn btn-info waves-effect waves-light btn-sm btn-circle m-2" name="' + iQID + '" onclick="Collector_View(' + "'ViewCick'" + ', this.name);"' + formLbl + ' data-toggle="modal" data-target=".bs-addDef-modal-lg"><i class="ti-pencil-alt"></i></a>';
        rowdetails += '<button class="btn btn-danger btn-sm waves-effect waves-light btn-circle m-2" data-toggle="modal" name="' + iQID + '" onclick="Collector_View(' + "'DeleteCick'" + ', this.name);" data-target="#delDefModal" data-whatever="@mdo" type="button"><i class="ti-trash"></i></button>';
        //end table row
        rowdetails += '</td>';

        rownumber++;
        rowdetails += '</tr>';
    }
    $('#tbodyCollectors').append(rowdetails);

}
function ShowCollectorResults(result) {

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
        AlertDissmissalText(msg, cls, "#divCollectors_Grid", "before");
        return;
    }

    var tRecordsNo = rows.TotalRecordsNo;
    var tRecords = rows.RecordsNo;
    var tResult = rows.ResultOfRecords;


    $('#btnTotalRecordsNo').append(tRecordsNo);
    $('#btnRecordsNo').append(tRecords);
    $('#btnResultOfRecords').append(tResult);

}

//view
function Collector_View(event,iQID) {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    let cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);

    var argument = [];

    argument.push(iQID);//IQID
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    var Order = 'Order By [IUID]';
    argument.push(Order);//Order

    let CollectorQID = $("#inputhiddenCollector").val(iQID);

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Pos/Collectors.asmx/POS_Collectors_Sp_Qry";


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
                if (event === 'ViewCick') {
                    ViewCollector(response.d);
                    $("#customtabdisable").removeClass(["disabled"]);                    
                    Collector_Customer_Qry();
                }
                if (event === 'DeleteCick') {
                    Collector_delete(response.d);
                }              
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divCollector", "before");
            }
        });


}
function ViewCollector(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divCollectors_Grid", "before");
        return;
    }

    let stringRow = JSON.stringify(rows.iData[0]);
    let row = JSON.parse(stringRow);


    let iQID = row["iQID"];
    let iUID = row["iUID"];
    let Name = row["Name"];
    let Birthdate = row["Birthdate"];
    let IsActive = row["IsActive"];
    let iAccountQID = row["iAccountQID"];
    let iEntry = row["iEntry"];
    let iEntryTime = row["iEntryTime"];
    let iEntrySystem = row["iEntrySystem"];
    let iEntryDevice = row["iEntryDevice"];
    let iModify = row["iModify"];
    let iModifyTime = row["iModifyTime"];
    let iModifySystem = row["iModifySystem"];
    let iModifyDevice = row["iModifyDevice"];
    let iAccountQID_Name = row["iAccountQID_Name"];


    $('#inputhiddeniQID').val(iQID);
    jQuery('#inputiUID').val(iUID);
    jQuery('#inputName').val(Name);
    /*var ArgusDateTime = Birthdate.split(' ',2);*/
    var ArgusDateTime = Birthdate.split(' ');
    let BDate = ArgusDateTime[0];
    let BTime = ArgusDateTime[1];
    var BDateSplit = BDate.split('-');
    let BDay = BDateSplit[2];
    let BMonth = BDateSplit[1];
    let BYear = BDateSplit[0];

    jQuery('#inputBirthDay').val(BDay);
    $("#inputBirthDay").on('dp.change', function (e) {
        $(this).val(BDay); 
    });
    jQuery('#inputBirthMonth').val(BMonth);
    $("#inputBirthMonth").on('dp.change', function (e) {
        $(this).val(BMonth); 
    });
    jQuery('#inputBirthYear').val(BYear);
    $("#inputBirthYear").on('dp.change', function (e) {
        $(this).val(BYear); 
    });

    if (isTruth(IsActive))
        $("#checkboxIsActive").prop("checked", true);
    else
        $("#checkboxIsActive").prop("checked", false);
   
    $('#customtabdisable').removeClass(["disabled"]);
    //trackingtab
    jQuery('#labeliQID').text(iQID);
    jQuery('#labeliAccountQID').text(iAccountQID);
    jQuery('#labeliEntry').text(iEntry);
    jQuery('#labeliEntryTime').text(iEntryTime);
    jQuery('#labeliEntrySystem').text(iEntrySystem);
    jQuery('#labeliEntryDevice').text(iEntryDevice);
    jQuery('#labeliModify').text(iModify);
    jQuery('#labeliModifyTime').text(iModifyTime);
    jQuery('#labeliModifySystem').text(iModifySystem);
    jQuery('#labeliModifyDevice').text(iModifyDevice);

}

//insert
function Collectors_Save() {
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

    let iQID = $('#inputhiddeniQID').val();
    let event = '';

    if (iQID === '') {
        argument.push('');//iQID 
        event = 'Insert';
    }
    else {
        argument.push(iQID);//iQID   
        event = 'Update';
    }

    let iUID = jQuery('#inputiUID').val();
    argument.push(iUID); //iUID

    let Name = jQuery('#inputName').val();
    argument.push(Name); //Name



    let BirthDay = jQuery('#inputBirthDay').val();
    let BDay = "";
    if (BirthDay.length == 1)
    {
        BDay = `0${BirthDay}`;
    }
    else {
        BDay = BirthDay;
    }
    let BirthMonth = jQuery('#inputBirthMonth').val();
    let BMonth = "";
    if (BirthMonth.length == 1) {
        BMonth = `0${BirthMonth}`;
    }
    else {
        BMonth = BirthMonth;
    }
    let BYear = jQuery('#inputBirthYear').val();

    let Birthdate = `${BYear}-${BMonth}-${BDay}`;
    argument.push(Birthdate);//Birthdate    

    //Apply
    let IsActive = '';
    if ($("#checkboxIsActive").is(':checked'))
        IsActive = true;
    else
        IsActive = false;
    argument.push(IsActive);   

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "";

    if (iQID === '') {
        srv = "/iServices/Core/Pos/Collectors.asmx/POS_Collectors_Sp_Ins";
    }
    else {
        srv = "/iServices/Core/Pos/Collectors.asmx/POS_Collectors_Sp_Upd";
    }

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
                ShowNewCollector(response.d);
                $('#customtabdisable').removeClass(["disabled"]);
                Collector_Qry();
                cleardata();
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divCollector", "before");
            }
        }
    );
}
function ShowNewCollector(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divCollector", "before");
        return;
    }

    formLbl = "$('#FormLbl').text('Update');";
    var rownumber = '*';

    var newrowdetails = '';

    for (c = 0; c < rows.iData.length; ++c) {

        var row = rows.iData[c];
        var iQID = row["iQID"];
        var iUID = row["iUID"];
        var Name = row["Name"];

        newrowdetails += '<tr class="align-content-center" id="' + iQID + '-tr">';
        newrowdetails += '<td class="text-nowrap text-center align-middle" scope="newrow">*</td>';

        newrowdetails += '<td class="align-middle" id ="' + iQID + '-iUIDField">' + iUID + '</td>';
        newrowdetails += '<td class="align-middle" id ="' + iQID + '-NameField">' + Name + '</td>';
        newrowdetails += '<td class="text-center">';
        //table newrow Controls
        newrowdetails += '<a class="btn btn-info waves-effect waves-light btn-sm btn-circle m-2" name="' + iQID + '" onclick="Collector_View(' + "'ViewCick'" + ', this.name);"' + formLbl + ' data-toggle="modal" data-target=".bs-addDef-modal-lg"><i class="ti-pencil-alt"></i></a>';
        newrowdetails += '<button class="btn btn-danger btn-sm waves-effect waves-light btn-circle m-2" data-toggle="modal" name="' + iQID + '" onclick="Collector_View(' + "'DeleteCick'" + ', this.name);" data-target="#delDefModal" data-whatever="@mdo" type="button"><i class="ti-trash"></i></button>';
        //end table newrow
        newrowdetails += '</td>';

        newrowdetails += '</tr>';

    }

    $('#tbodyCollectors').prepend(newrowdetails);

}



//delete
function Collector_delete(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divCollectors_Grid", "before");
        return;
    }

    let stringRow = JSON.stringify(rows.iData[0]);
    let row = JSON.parse(stringRow);


    var iQID = row["iQID"];
    jQuery('#inputhiddeniQID').val(iQID);
}

function Collector_Delete_confirm() {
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

    let iQID = $('#inputhiddeniQID').val();
    argument.push(iQID);//iQID     
    argument.push('');//iDeleteRelatedData
    argument.push('');//iReference


    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);

    var srv = "/iServices/Core/Pos/Collectors.asmx/POS_Collectors_Sp_Del";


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
                jQuery('#' + iQID + '-tr').remove();
                $('#inputhiddeniQID').val('');
                var message = JSON.parse(response.d);
                AlertDissmissalText(message.iMessage, message.iClass, "#divCollectors_Grid", "before");
                Collector_Qry();
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divCollectors_Grid", "before");
            }
        });
}

//clear
function cleardata() {
    $('#inputhiddeniQID').val('');

    //basictab    
    jQuery('#inputiUID').val('');
    jQuery('#inputName').val('');  
    jQuery('#inputBirthDay').val('');
    jQuery('#inputBirthMonth').val('');
    jQuery('#inputBirthYear').val('');
    $("#checkboxIsActive").prop("checked", true);

    //trackingtab
    jQuery('#labeliQID').text('');
    jQuery('#labeliAccountQID').text('');
    jQuery('#labeliEntry').text('');
    jQuery('#labeliEntryTime').text('');
    jQuery('#labeliEntrySystem').text('');
    jQuery('#labeliEntryDevice').text('');
    jQuery('#labeliModify').text('');
    jQuery('#labeliModifyTime').text('');
    jQuery('#labeliModifySystem').text('');
    jQuery('#labeliModifyDevice').text('');
}

//init
function InitCollector() {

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
                jQuery('#inputhiddenCredential').val(response.d);
                jQuery('#divShowProgress').remove();
                Collector_Qry();
                $('#customtabdisable').removeClass(["disabled"]);
                
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#loginform", "before");
                jQuery('#divShowProgress').remove();
            }
        });
}

function makeCustomerTabDisabled() {
    $('#customtabdisable').addClass(["disabled"]);
    jQuery('#tbodyCollectorCustomer').html('');
}
