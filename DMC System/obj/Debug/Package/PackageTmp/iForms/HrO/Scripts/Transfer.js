jQuery(window).ready(
    function () {
        InitTransfer();
        
    }
);

//QRY
function Transfer_Qry() {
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
    let objectQID = $('#SelectObJECTQIDQry').val();
    argument.push(objectQID);//ObjectQID,
    
    argument.push('');//SID,

    let EmployeeQID = $('#FromSelectEmployeeQIDQry').val();
     argument.push(EmployeeQID);//EmployeeQID,
    
    argument.push('');//LocationQID,
    argument.push('');//DepartmentQID,

    let ToEmployeeQID = $('#ToSelectEmployeeQIDQry').val();
    argument.push(ToEmployeeQID);//ToEmployeeQID,
    argument.push('');//ToLocationQID,
    argument.push('');//ToDepartmentQID,

    let Top = 'Top ' + jQuery('#inputTop').val();
    argument.push(Top);//Top
    argument.push('');//Where
    let Keyword = jQuery('#inputSearch').val();
    argument.push('%' + Keyword + '%');//Keyword
    argument.push('');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/HrO/Transfer.asmx/iHrO_Transfer_Qry";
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
                ShowTransferResults(response.d);
                ShowTransferQRY(response.d);
                
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divSkills", "before");
            }
        });
}
function ShowTransferResults(result) {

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
        AlertDissmissalText(msg, cls, "#divSkills", "before");
        return;
    }

    var tRecordsNo = rows.TotalRecordsNo;
    var tRecords = rows.RecordsNo;
    var tResult = rows.ResultOfRecords;


    $('#btnTotalRecordsNo').append(tRecordsNo);
    $('#btnRecordsNo').append(tRecords);
    $('#btnResultOfRecords').append(tResult);

}
function ShowTransferQRY(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;
    jQuery('#tbodyTransfer').html('');

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divSkills", "before");
        return;
    }


    var rownumber = 1;

    var rowdetails = '';
    for (c = 0; c < rows.iData.length; ++c) {

        var row = rows.iData[c];
        let ObjectQID = row["ObjectQID"];
        let SID = row["SID"];
        let DateFrom = row["DateFrom"];
        let DateTo = row["DateTo"];
        let ToEmployeeQID_Fullname = row["ToEmployeeQID_FullName"];
        let SetOutOfService = row["SetOutOfService"]
        let objectQID_Name = row["ObjectQID_Name"];

        rowdetails += '<tr class="align-content-center" id="' + ObjectQID + '-' + SID + '-tr">';
        rowdetails += '<td class="text-nowrap text-center align-middle" scope="row">' + rownumber + '</td>';

        rowdetails += '<td class="align-middle" id ="' + ObjectQID + '-' + SID + '-SIDField">' + SID + '</td>';
        rowdetails += '<td class="align-middle" id ="' + ObjectQID + '-' + SID + '-DateFromField">' + DateFrom + '</td>';
        rowdetails += '<td class="align-middle" id ="' + ObjectQID + '-' + SID + '-DateToField">' + DateTo + '</td>';
        rowdetails += '<td class="align-middle" id ="' + ObjectQID + '-' + SID + '-ToEmployeeQID_FullnameField">' + ToEmployeeQID_Fullname + '</td>';
        rowdetails += '<td class="align-middle" id ="' + ObjectQID + '-' + SID + '-objectQID_NameField">' + objectQID_Name + '</td>';
        if (SetOutOfService == 'True') {
            rowdetails += '<td class="align-middle"><input type="checkbox" checked name="' + ObjectQID + ',' + SID + '" onchange = "setOfServiceToFalse(this.name);"></td>';
        } else {
            rowdetails += '<td class="align-middle"><input type="checkbox"  name="' + ObjectQID + ',' + SID + '" onchange = "setOfServiceToTrue(this.name);"></td>';

        }
        rowdetails += '<td class="text-center">';
        //table row Controls
        rowdetails += '<a class="btn btn-info waves-effect waves-light btn-sm btn-circle m-2" name="' + ObjectQID + ',' + SID + '" onclick="getData(this.name)" data-toggle="modal" data-target=".bs-addDef-modal-lg"><i class="ti-pencil-alt"></i></a>';
        rowdetails += '<a href="/HrO/TransferReport/' + ObjectQID + '/' + SID + '" class="btn btn-secondary waves-effect btn-sm btn-circle m-2" target="_blank" name="' + ObjectQID + ',' + SID + '" onclick=""><i class="fa fa-print"></i></a>';

        //end table row
        rowdetails += '</td>';

        rownumber++;
        rowdetails += '</tr>';
    }
    $('#tbodyTransfer').append(rowdetails);
}

//
function setOfServiceToTrue(name) {
    let dat = name;
    let namesplit = dat.split(',')
    let ObjectQID = namesplit[0];
    let SID = namesplit[1];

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
    argument.push(ObjectQID);//ObjectQID,
    argument.push(SID);//SID,
    argument.push(true);//EmployeeQID,
  

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/HrO/Transfer.asmx/iHrO_Transfer_Sp_OutOfService";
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
                alert("true");
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divSkills", "before");
            }
        });
}
function setOfServiceToFalse(name) {
    let dat = name;
    let namesplit = dat.split(',')
    let ObjectQID = namesplit[0];
    let SID = namesplit[1];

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
    argument.push(ObjectQID);//ObjectQID,
    argument.push(SID);//SID,
    argument.push(false);//EmployeeQID,


    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/HrO/Transfer.asmx/iHrO_Transfer_Sp_OutOfService";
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
                alert(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divSkills", "before");
            }
        });
}

//save
function insert_transfer() {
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

    let ObjectQID = $('#SelectObject').val();
    argument.push(ObjectQID);//ObjectQID,0
    argument.push('');//SID,1
    let DateFrom = $('#inputStartDateTime').val();
    argument.push(DateFrom);//DateFrom,2
    let DateTo = $('#inputEndDateTime').val();
    argument.push(DateTo);//DateTo,3
    let EmployeeQID = $('#inputhiddenEmployeeQID').val();
    argument.push(EmployeeQID);//EmployeeQID,4
    let LocationQID = $('#inputhiddenLocationQID').val();
    argument.push(LocationQID);//LocationQID,5
    let DepartmentQID = $('#inputhiddenDepartmentQID').val();
    argument.push(DepartmentQID);//DepartmentQID,6
    argument.push(false);//OutOfService,7
    let ToEmployeeQID = $('#SelectEmployeeQID').val();
    argument.push(ToEmployeeQID);//EmployeeQID,8
    let ToLocationQID = $('#SelectLocationQID').val();
    argument.push(ToLocationQID);//LocationQID,9
    let ToDepartmentQID = $('#SelectDepartmentQID').val();
    argument.push(ToDepartmentQID);//DepartmentQID,10
    argument.push(false);//SetOutOfService,11

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/HrO/Transfer.asmx/iHrO_Transfer_Ins";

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
                addTransfer(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divSkills", "before");
            }
        }
    );
}
function addTransfer(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divSkills", "before");
        return;
    }

    var rownumber = '*';

    var newrowdetailDetails = '';
    for (c = 0; c < rows.iData.length; ++c) {

        var row = rows.iData[c];
        let ObjectQID = row["ObjectQID"];
        let SID = row["SID"];
        let DateFrom = row["DateFrom"];
        let DateTo = row["DateTo"];
        let ToEmployeeQID_Fullname = row["ToEmployeeQID_FullName"];
        let SetOutOfService = row["SetOutOfService"]


        newrowdetailDetails += '<tr class="align-content-center bg-info text-white"  id="' + ObjectQID + '-' + SID + '-tr">';
        newrowdetailDetails += '<td class="text-nowrap text-center align-middle" scope="row">' + rownumber+'</td>';

        newrowdetailDetails += '<td class="align-middle" id ="' + ObjectQID + '-' + SID + '-SIDField">' + SID + '</td>';
        newrowdetailDetails += '<td class="align-middle" id ="' + ObjectQID + '-' + SID + '-DateFromField">' + DateFrom + '</td>';
        newrowdetailDetails += '<td class="align-middle" id ="' + ObjectQID + '-' + SID + '-NameField">' + DateTo + '</td>';
        newrowdetailDetails += '<td class="align-middle" id ="' + ObjectQID + '-' + SID + '-NameField">' + ToEmployeeQID_Fullname + '</td>';
        if (SetOutOfService == 'True') {
            newrowdetailDetails += '<td class="align-middle"><input type="checkbox" checked name="' + ObjectQID + ',' + SID + '" onchange = "setOfServiceToFalse(this.name);"></td>';
        } else {
            newrowdetailDetails += '<td class="align-middle"><input type="checkbox"  name="' + ObjectQID + ',' + SID + '" onchange = "setOfServiceToTrue(this.name);"></td>';

        }
        newrowdetailDetails += '<td class="text-center">';
        //table row Controls
        newrowdetailDetails += '<a class="btn btn-info waves-effect waves-light btn-sm btn-circle m-2" name="' + ObjectQID + '-' + SID + '" onclick="" data-toggle="modal" data-target=".bs-addDef-modal-lg"><i class="ti-pencil-alt"></i></a>';
        //end table row
        newrowdetailDetails += '</td>';

        newrowdetailDetails += '</tr>';
    }
    $('#tbodyTransfer').prepend(newrowdetailDetails);
}

//return Data
function getData(name) {
    let names = name;
    let splitnames = names.split(",");
    let objectQID = splitnames[0];
    let SID = splitnames[1];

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
    argument.push(objectQID);//ObjectQID,
    argument.push(SID);//SID,
    argument.push('');//EmployeeQID,
    argument.push('');//LocationQID,
    argument.push('');//DepartmentQID,
    argument.push('');//ToEmployeeQID,
    argument.push('');//ToLocationQID,
    argument.push('');//ToDepartmentQID,
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/HrO/Transfer.asmx/iHrO_Transfer_Qry";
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
                viewcalledData(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divSkills", "before");
            }
        });
}
function viewcalledData(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;
    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divSkills", "before");
        return;
    }

    for (c = 0; c < rows.iData.length; ++c) {

        var row = rows.iData[c];
        let ObjectQID = row["ObjectQID"];
        let SID = row["SID"];
        let DateFrom = row["DateFrom"];
        let DateTo = row["DateTo"];
        let EmployeeQID = row["EmployeeQID"];
        let LocationQID = row["LocationQID"];
        let DepartmentQID = row["DepartmentQID"];
        let OutOfService = row[""];
        let ToEmployeeQID = row[""];
        let ToLocationQID = row[""];
        let ToDepartmentQID = row[""];
        let SetOutOfService = row[""];
       
        let ObjectQID_Name = row[""];
        let iLangObjectQID_Name = row[""];
        let iAccountQID_Name = row[""];
        let iLangiAccountQID_Name = row[""];
        let DepartmentQID_Name = row[""];
        let iLangDepartmentQID_Name = row[""];
        let EmployeeQID_iUID = row[""];
        let EmployeeQID_FullName = row[""];
        let LocationQID_Name = row[""];
        let iLangLocationQID_Name = row[""];
        let ToLocationQID_Name = row["ToLocationQID_Name"];
        let iLangToLocationQID_Name = row[""];
        let ToEmployeeQID_iUID = row[""];
        let ToEmployeeQID_FullName = row["ToEmployeeQID_FullName"];
        let ToDepartmentQID_Name = row["ToDepartmentQID_Name"];
        let iLangToDepartmentQID_Name = row[""];

        let iAccountQID = row["iAccountQID"];
        let iEntry = row["iEntry"];
        let iEntryTime = row["iEntryTime"];
        let iEntrySystem = row["iEntrySystem"];
        let iEntryDevice = row["iEntryDevice"];
        let iModify = row["iModify"];
        let iModifyTime = row["iModifyTime"];
        let iModifySystem = row["iModifySystem"];
        let iModifyDevice = row["iModifyDevice"];

        //$('#SelectObject').trigger('change').val(ObjectQID);
        $('#inputStartDateTime').val(DateFrom);
        $('#inputEndDateTime').val(DateTo);

        $('#Description').val('');
        $('#SerialNumber').val('');
        $('#ChassisNumber').val('');
        $('#inputValue').val('');
        $('#DepartmentQID').val(ToDepartmentQID_Name);
        $('#LocationQID').val(ToLocationQID_Name);
        $('#EmployeeQID').val(ToEmployeeQID_FullName);

        $('#labeliQID').text(ObjectQID);
        $('#labelTypeQID').text(SID);
        $('#labeliAccountQID').text(iAccountQID);
        $('#labeliEntry').text(iEntry);
        $('#labeliEntryTime').text(iEntryTime);
        $('#labeliEntrySystem').text(iEntrySystem);
        $('#labeliEntryDevice').text(iEntryDevice);
        $('#labeliModify').text(iModify);
        $('#labeliModifyTime').text(iModifyTime);
        $('#labeliModifySystem').text(iModifySystem);
        $('#labeliModifyDevice').text(iModifyDevice);

    }
}

//clear
function clearForm() {


    $('#SelectObject').val('').trigger('change');
    $('#inputStartDateTime').val('');
    $('#inputEndDateTime').val('');
    $('#Description').val('');
    $('#SerialNumber').val('');
    $('#ChassisNumber').val('');
    $('#inputValue').val('');
    $('#DepartmentQID').val('');
    $('#LocationQID').val('');
    $('#EmployeeQID').val('');

    $('#SelectEmployeeQID').val('').trigger('change');
    $('#SelectDepartmentQID').val('').trigger('change');
    $('#SelectLocationQID').val('').trigger('change');

    $('#labeliQID').text("------");
    $('#labelTypeQID').text("------");
    $('#labeliAccountQID').text("------");
    $('#labeliEntry').text("------");
    $('#labeliEntryTime').text("------");
    $('#labeliEntrySystem').text("------");
    $('#labeliEntryDevice').text("------");
    $('#labeliModify').text("------");
    $('#labeliModifyTime').text("------");
    $('#labeliModifySystem').text("------");
    $('#labeliModifyDevice').text("------");

}
//init
function InitTransfer() {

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
                Transfer_Qry();
                Employees_Qry_Filter();
                Employees_Qry_Filter_To();
               // Objects_Qry();
                ObjectsNew_Qry();
                Employees_Qry();
                Locations_Qry();
                Departments_Qry();
                Groups_Qry();
                Categories_Qry();
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#loginform", "after");
                jQuery('#divShowProgress').remove();
            }
        });

}