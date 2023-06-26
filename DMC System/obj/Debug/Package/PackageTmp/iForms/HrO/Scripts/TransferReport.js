jQuery(window).ready(
    function () {
        InitTransferReport();
    }
);

function link() {
    let addressValue = window.location.pathname;
    let linksplit = addressValue.split('/');

    let ObjectQID = linksplit[3];
    let SID = linksplit[4];

    Transfer_Qry(ObjectQID, SID);
}

//QRY
function Transfer_Qry(ObjectQID, SID) {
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
                ShowTransferQRY(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divSkills", "before");
            }
        });
}

function ShowTransferQRY(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;
    jQuery('#tbodyTransfer').html('');
    $('#TransferLoad').removeClass('d-none');

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divSkills", "before");
        return;
    }

    var rowdetails = '';
    for (c = 0; c < rows.iData.length; ++c) {

        var row = rows.iData[c];
        let ObjectQID = row["ObjectQID"];
        let SID = row["SID"];
        let DateFrom = row["DateFrom"];
        let DateTo = row["DateTo"];
        let objectQID_Name = row["ObjectQID_Name"];

        let fromEmployee_iUID = row["EmployeeQID_iUID"];
        let fromEmployeeName = row["EmployeeQID_FullName"];
        let fromDepartmentName = row["DepartmentQID_Name"];
        let fromLocationName = row["LocationQID_Name"];
           
        let toEmployeeiUID = row["ToEmployeeQID_iUID"];
        let toEmployeeQIDName = row["ToEmployeeQID_FullName"];
        let toDepartmentName = row["ToDepartmentQID_Name"];
        let toLocationName = row["ToLocationQID_Name"];

        $('#transfer_number').text('#' + SID);

        $('#fromEmployee_iUID').text('Emp ID:' + fromEmployee_iUID);
        $('#fromEmployeeName').text('Emp Name:' + fromEmployeeName);
        $('#fromDepartmentName').text('Dep:' + fromDepartmentName);
        $('#fromLocationName').text('Location:' + fromLocationName);

        $('#toEmployeeiUID').text('Emp ID:' + toEmployeeiUID);
        $('#toEmployeeQIDName').text('Emp Name:' + toEmployeeQIDName);
        $('#toDepartmentName').text('Dep:' +toDepartmentName);
        $('#toLocationName').text('Location:' + toLocationName);

        rowdetails += '<tr class="align-content-center" id="' + ObjectQID + '-' + SID + '-tr">';
        rowdetails += '<td class="align-middle" id ="' + ObjectQID + '-' + SID + '-SIDField">' + SID + '</td>';
        rowdetails += '<td class="align-middle" id ="' + ObjectQID + '-' + SID + '-DateFromField">' + DateFrom + '</td>';
        rowdetails += '<td class="align-middle" id ="' + ObjectQID + '-' + SID + '-DateToField">' + DateTo + '</td>';
        rowdetails += '<td class="align-middle" id ="' + ObjectQID + '-' + SID + '-objectQID_NameField">' + objectQID_Name + '</td>';
        rowdetails += '</tr>';
    }
    $('#tbodyTransfer').append(rowdetails);

    $('#TransferLoad').addClass('d-none');
}
//init
function InitTransferReport() {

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
                link();
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#loginform", "after");
                jQuery('#divShowProgress').remove();
            }
        });

}