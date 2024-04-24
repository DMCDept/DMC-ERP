jQuery(window).ready(
    function () {
        CheckEmployee();
        InitEmployee_Activity_Balance();
        initMainStyle();
    }
);
function initMainStyle() {
    $("#navbarSupportedContent").attr("data-navbarbg", "skin5");
    $(".left-sidebar").attr("data-sidebarbg", "skin6");
    $(".logo-text").text("Employee");
    $(".dt-button").addClass("btn btn-info");
}
function CheckEmployee() {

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
                GetCurrentYear();
                GetCurrentEmployee();
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#loginform", "before");
                jQuery('#divShowProgress').remove();
            }
        });

}
function GetCurrentEmployee() {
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
    argument.push(''); //iQID
    argument.push(''); //ContactQID
    argument.push(''); //JobQID
    argument.push(''); //LocationQID
    argument.push(''); //DepartmentQID
    argument.push(''); //CurrencyQID
    argument.push(''); //ClassQID
    argument.push(''); //CategoryQID
    argument.push(''); //DivisionQID
    argument.push(''); //SectorQID
    argument.push(''); //SectionQID
    argument.push(''); //GroupQID
    argument.push(''); //iAccountQID
    argument.push(''); //iUser
    argument.push(''); //iMessage
    argument.push(''); //iMessageText
    argument.push(''); //Top
    argument.push(''); //Where
    argument.push(''); //Keyword
    argument.push(''); //Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/HrE/Employees.asmx/iHrE_CurrenEmployee_Sp_Qry";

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
                GetEmployee(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divEmployeeActivities", "before");
            }
        });
}
function GetEmployee(result) {

    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divEmployeeActivities", "before");
        return;
    }

    if (rows.iData.length === 0) {
        $('#AuthorizationModal').modal('show');
    }

    for (c = 0; c < rows.iData.length; ++c) {
        var row = rows.iData[c];
        var iQID = row["iQID"];
        var ContactQID = row["ContactQID"];
        var ContactQID_Name = row["ContactQID_Name"];

        let employee = $('#inputhiddenEmployee').val();

        if (employee === '') {
            $('#inputhiddenEmployee').val(iQID);
            Emp_Act_Bal_main();
        }
    }
}

//View
function Emp_Act_Bal_View(event, name) {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();


    let cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);
    var nameSplit = name.split(",", 3);

    var EmployeeQID = nameSplit[0];
    var ActivityQID = nameSplit[1];
    var SID = nameSplit[2];
    var argument = [];

    argument.push(EmployeeQID);//EmployeeQID
    argument.push(ActivityQID);//ActivityQID
    argument.push('');//ElementQID
    argument.push('');//SID    
    argument.push('');//YearQID
    argument.push('');//PeriodQID

    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('');//Order


    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/HrE/HR/Att/Employee_Activity_Balance.asmx/HR_Att_Employee_Activity_Balance_Qry";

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
                    View_Emp_Act_Bal(response.d);
                }
                if (event === 'DeleteCick') {
                    deleteEmpAvtBal(name);
                }
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divBatches", "before");
            }
        });


}
function View_Emp_Act_Bal(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divSkillTypes", "before");
        return;
    }

    let stringRow = JSON.stringify(rows.iData[0]);
    let row = JSON.parse(stringRow);

    let ContactQID_Name = row["ContactQID_Name"];
    let EmployeeQID = row["EmployeeQID"];
    let SID = row["SID"];
    let Employeeoption = '<option value="' + EmployeeQID + '">' + ContactQID_Name + '</option>\n';
    Employeeoption += '<option id="LoadEmployee" value="Load">Load</option>\n';
    jQuery('#SelectEmployeeQID').empty().append(Employeeoption);

    let ActivityQID_Name = row["ActivityQID_Name"];
    let ActivityQID = row["ActivityQID"];
    let Avtivityoption = '<option value="' + ActivityQID + '">' + ActivityQID_Name + '</option>\n';
    Avtivityoption +='<option id="LoadActivity" value="Load">Load</option>\n';
    jQuery('#SelectActivityQID').empty().append(Avtivityoption);

    //let YearQID_Name = row["YearQID_Name"];
    //let YearQID = row["YearQID"];
    //let Yearoption = '';
    //if (YearQID == "") {
    //    Yearoption += '<option value="">Select</option>\n';
    //}
    //else {
    //    Yearoption += '<option value="' + YearQID + '">' + YearQID_Name + '</option>\n';
    //}
    
    //Yearoption += '<option id="Load" value="Load">Load</option>\n';
    //jQuery('#SelectYearQID').empty().append(Yearoption);

    //let PeriodQID_Name = row["PeriodQID_Name"];
    //let PeriodQID = row["PeriodQID"];
    //let YearPeriodoption = '<option value="' + PeriodQID + '">' + PeriodQID_Name + '</option>\n';
    //YearPeriodoption += '<option id="LoadPeriod" value="Load">Load</option>\n'
    //jQuery('#SelectPeriodQID').empty().append(YearPeriodoption);

    let Opening = row["Opening"];
    let Balance = row["Balance"];
    let PostedBalance = row["PostedBalance"];

    let Subtracted = row["Subtracted"];
    let Added = row["Added"];

    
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


    jQuery('#inputhiddenEmployeeQID').val(EmployeeQID);
    jQuery('#inputhiddenActivityQID').val(ActivityQID);
    jQuery('#inputhiddenSID').val(SID);
    //basictab    
    jQuery('#SelectEmployeeQID').val(EmployeeQID);
    jQuery('#SelectActivityQID').val(ActivityQID);

    //jQuery('#SelectYearQID').val(YearQID);
    //jQuery('#SelectPeriodQID').val(PeriodQID);

    jQuery('#inputOpening').val(Opening);
    jQuery('#inputBalance').val(Balance);

    jQuery('#inputPostedBalance').val(PostedBalance);
    jQuery('#inputSubtracted').val(Subtracted);
    jQuery('#inputAdded').val(Added);

    if (IsActive === true || IsActive === 'True')
        $("#checkboxIsActive").prop("checked", true);
    else
        $("#checkboxIsActive").prop("checked", false);


    //trackingtab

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

//QRY
function Emp_Act_Bal_main() {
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
    let EmployeeQID = $('#inputhiddenEmployee').val();
    argument.push(EmployeeQID);//,
    let ActivityQID = jQuery('#FilterActivityQID').val();
    if (!faltyValue(ActivityQID))
        argument.push(ActivityQID);//ActivityQID
    else
        argument.push('');//ActivityQID
    argument.push('');//ElementQID
    argument.push('');//SID 
    if (jQuery('#SelectYearQID').val() !== '') {
        var YearQID = jQuery('#SelectYearQID').val();
        argument.push(YearQID);//YearQID

    }
    else argument.push('');//YearQID

    if (jQuery('#SelectPeriodQID').val() !== '') {
        var PeriodQID = jQuery('#SelectPeriodQID').val();
        argument.push(PeriodQID);//PeriodQID
    }
    else argument.push('');//PeriodQID
    //argument.push('');//YearQID
    //argument.push('');//PeriodQID
    let Top = "Top " + jQuery('#inputTop').val();
    argument.push(Top);//Top
    let where = "";
    argument.push(where);//Where
    let Keyword = "%" + jQuery('#inputSearch').val() + "%";
    argument.push(Keyword);//Keyword
    argument.push('Order By [FromDate] Desc');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/HrE/HR/Att/Employee_Activity_Balance.asmx/HR_Att_Employee_Activity_Balance_Qry";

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
                Show_Emp_Act_Bal_Results(response.d);
                ShowEmpActBal(response.d);
                jQuery('#Employee_Activity_BalanceLoad').addClass(["d-none"]);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#SelectEmployeeQID", "after");
            }
        });
}
function ShowEmpActBal(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;
    jQuery('#tbodyEmployee_Activity_Balance').html('');

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divEmployee_Activity_Balance", "before");
        return;
    }


    var rownumber = 1;

    var rowdetails = '';
    for (c = 0; c < rows.iData.length; ++c) {

        var row = rows.iData[c];

        var YearQID = row["YearQID"];
        var YearQID_Name = row["YearQID_Name"];
        var EmployeeQID = row["EmployeeQID"];
        var ContactQID_Name = row["ContactQID_Name"];
        var ActivityQID = row["ActivityQID"];
        var ActivityQID_Name = row["ActivityQID_Name"];
        var NetBalance = row["NetBalance"];
        var SID = row["SID"];
        let PeriodQID_Name = row["PeriodQID_Name"];
      
        rowdetails += '<tr class="align-content-center" id="' + EmployeeQID + '-tr">';
        rowdetails += '<td class="text-nowrap text-center align-middle" scope="row">' + rownumber + '</td>';

        rowdetails += '<td class="align-middle" id ="' + EmployeeQID + '-EmployeeQIDField">' + ContactQID_Name + '</td>';
        rowdetails += '<td class="align-middle" id ="' + EmployeeQID + '-ActivityQID_NameField">' + ActivityQID_Name + '</td>';
        rowdetails += '<td class="align-middle" id ="' + EmployeeQID + '-YearPeriodQID_NameField">' + PeriodQID_Name + " " + YearQID_Name + '</td>';
        rowdetails += '<td class="align-middle" id ="' + EmployeeQID + '-NetBalanceField">' + NetBalance + '</td>';
        rowdetails += '<td class="text-center">';
        //table row Controls
        rowdetails += '<a class="btn btn-info waves-effect waves-light btn-sm btn-circle m-2" name="' + EmployeeQID + ',' + ActivityQID + ',' + ActivityQID +'" onclick="Emp_Act_Bal_View(' + "'ViewCick'" + ' , this.name );"  data-toggle="modal" data-target=".bs-addDef-modal-lg"><i class="ti-pencil-alt"></i></a>';
        rowdetails += '<button class="btn btn-danger btn-sm waves-effect waves-light btn-circle m-2" data-toggle="modal" name="' + EmployeeQID + ',' + ActivityQID + ',' + SID +'" onclick="Emp_Act_Bal_View(' + "'DeleteCick'" + ' , this.name );"" data-target="#delDefModal" data-whatever="@mdo" type="button"><i class="ti-trash"></i></button>';
        //end table row
        rowdetails += '</td>';

        rownumber++;
        rowdetails += '</tr>';
    }
    $('#tbodyEmployee_Activity_Balance').append(rowdetails);

}
function Show_Emp_Act_Bal_Results(result) {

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
        AlertDissmissalText(msg, cls, "#divEmployee_Activity_Balance", "before");
        return;
    }

    var tRecordsNo = rows.TotalRecordsNo;
    var tRecords = rows.RecordsNo;
    var tResult = rows.ResultOfRecords;

    $('#btnTotalRecordsNo').append(tRecordsNo);
    $('#btnRecordsNo').append(tRecords);
    $('#btnResultOfRecords').append(tResult);
}

//insert
function saveOrUpdate() {
    if (jQuery('#inputhiddenEmployeeQID').val() == null || jQuery('#inputhiddenEmployeeQID').val() == '') {
        Emp_Act_Bal_ins();
    }
    else {
        Emp_Act_Bal_upd();
    }
}
function Emp_Act_Bal_ins() {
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

    let EmployeeQID = jQuery('#SelectEmployeeQID').val();
    argument.push(EmployeeQID);//EmployeeQID

    let ActivityQID = jQuery('#SelectActivityQID').val();
    argument.push(ActivityQID); //ActivityQID

    argument.push(''); //SID

    let YearQID = jQuery('#SelectYearQID').val();
    argument.push(YearQID); //YearQID

    let PeriodQID = jQuery('#SelectPeriodQID').val();
    argument.push(PeriodQID); //PeriodQID

    argument.push('');//FromDate
    argument.push('');//ToDate
    argument.push('');//Datepart

    let Opening = jQuery('#inputOpening').val(); 
    argument.push(Opening); //Opening

    let Balance = jQuery('#inputBalance').val(); 
    argument.push(Balance); //Balance

    let Subtracted = jQuery('#inputSubtracted').val(); 
    argument.push(Subtracted); //Subtracted

    let Added = jQuery('#inputAdded').val(); 
    argument.push(Added); //Added

    let PostedBalance = jQuery('#inputPostedBalance').val(); 
    argument.push(PostedBalance); //PostedBalance

    let IsActive = '';
    if ($("#checkboxIsActive").is(':checked'))
        IsActive = true;
    else
        IsActive = false;

    argument.push(IsActive); //IsActive


    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/HrE/HR/Att/Employee_Activity_Balance.asmx/HR_Att_Employee_Activity_Balance_Ins";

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
                ShowNewEmp_Act_Bal(response.d);
                AlertDissmissalText('Employee Activity Balance Saved Successfully!', "Success", "#divEmployee_Activity_Balance", "before");

            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divEmployee_Activity_Balance", "before");
            }
        }
    );
}

function ShowNewEmp_Act_Bal(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divEmployee_Activity_Balance", "before");
        return;
    }


    var rownumber = '*';

    var newrowdetails = '';

    formLbl = "$('#FormLbl').text('Update');";

    for (c = 0; c < rows.iData.length; ++c) {
        var row = rows.iData[c];

        var YearQID = row["YearQID"];
        var YearQID_Name = row["YearQID_Name"];
        var EmployeeQID = row["EmployeeQID"];
        var ActivityQID = row["ActivityQID"];
        var ContactQID_Name = row["ContactQID_Name"];
        var ActivityQID_Name = row["ActivityQID_Name"];
        var NetBalance = row["NetBalance"];
        let PeriodQID_Name = row["PeriodQID_Name"];

        newrowdetails += '<tr class="align-content-center bg-info text-white"  id="' + EmployeeQID + '-tr">';
        newrowdetails += '<td class="text-nowrap text-center align-middle" scope="row">' + rownumber + '</td>';

        newrowdetails += '<td class="align-middle" id ="' + EmployeeQID + '-EmployeeQIDField">' + ContactQID_Name + '</td>';
        newrowdetails += '<td class="align-middle" id ="' + EmployeeQID + '-ActivityQID_NameField">' + ActivityQID_Name + '</td>';
        newrowdetails += '<td class="align-middle" id ="' + EmployeeQID + '-YearPeriodQID_NameField">' + PeriodQID_Name + " " + YearQID_Name + '</td>';
        newrowdetails += '<td class="align-middle" id ="' + EmployeeQID + '-NetBalanceField">' + NetBalance + '</td>';
        
        newrowdetails += '<td class="text-center">';
        //table row Controls
        newrowdetails += '<a class="btn btn-info waves-effect waves-light btn-sm btn-circle m-2" name="' + EmployeeQID + '" onclick="Years_View(' + "'ViewCick'" + ', this.name);" data-toggle="modal" data-target=".bs-addDef-modal-lg"><i class="ti-pencil-alt"></i></a>';
        newrowdetails += '<button class="btn btn-danger btn-sm waves-effect waves-light btn-circle m-2" data-toggle="modal" name="' + EmployeeQID + '" onclick="Years_View(' + "'DeleteCick'" + ', this.name);" data-target="#delDefModal" data-whatever="@mdo" type="button"><i class="ti-trash"></i></button>';

        //newrowdetails += '<td class="text-center">';
        newrowdetails += '</td>';
        newrowdetails += '</tr>';
    }
    $('#tbodyEmployee_Activity_Balance').prepend(newrowdetails);

}

//update
function Emp_Act_Bal_upd() {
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

    let EmployeeQID = jQuery('#inputhiddenEmployeeQID').val();
    let ActivityQID = jQuery('#inputhiddenActivityQID').val();
    let SID = jQuery('#inputhiddenSID').val();
    argument.push(EmployeeQID);//EmployeeQID
    argument.push(EmployeeQID);//EmployeeQIDOld

    argument.push(ActivityQID);//ActivityQID
    argument.push(ActivityQID); //ActivityQIDOld

    argument.push(SID); //SID
    argument.push(SID); //SIDOld

    let YearQID = jQuery('#SelectYearQID').val();
    argument.push(YearQID); //YearQID

    let PeriodQID = jQuery('#SelectPeriodQID').val();
    argument.push(PeriodQID); //PeriodQID

    argument.push('');//FromDate
    argument.push('');//ToDate
    argument.push('');//Datepart

    let Opening = jQuery('#inputOpening').val();
    argument.push(Opening); //Opening

    let Balance = jQuery('#inputBalance').val();
    argument.push(Balance); //Balance

    let Subtracted = jQuery('#inputSubtracted').val();
    argument.push(Subtracted); //Subtracted

    let Added = jQuery('#inputAdded').val();
    argument.push(Added); //Added

    let PostedBalance = jQuery('#inputPostedBalance').val();
    argument.push(PostedBalance); //PostedBalance

    let IsActive = '';
    if ($("#checkboxIsActive").is(':checked'))
        IsActive = true;
    else
        IsActive = false;

    argument.push(IsActive); //IsActive

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/HrE/HR/Att/Employee_Activity_Balance.asmx/HR_Att_Employee_Activity_Balance_upd";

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
                //alert("update");
                ShowEmpActBal(response.d);
                AlertDissmissalText('Employee Activity Balance Updated Successfully!', "Success", "#divEmployee_Activity_Balance", "before");

            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divEmployee_Activity_Balance", "before");
            }
        }
    );

}

//delete
function deleteEmpAvtBal(name) {
    var nameSplit = name.split(",", 3);

    var EmployeeQID = nameSplit[0];
    var ActivityQID = nameSplit[1];
    var SID = nameSplit[2];
    jQuery('#inputhiddenEmployeeQID').val(EmployeeQID);
    jQuery('#inputhiddenActivityQID').val(ActivityQID);
    jQuery('#inputhiddenSID').val(SID);
}
function Employee_Activity_Balance_Delete() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);

    let EmployeeQID = jQuery('#inputhiddenEmployeeQID').val();
    let ActivityQID = jQuery('#inputhiddenActivityQID').val();
    let SID = jQuery('#inputhiddenSID').val();
    var argument = [];

    argument.push(EmployeeQID);//EmployeeQID   
    argument.push(ActivityQID);//ActivityQID 
    argument.push(SID);//SID
    argument.push('');//iDeleteRelatedData
    argument.push('');//iReference


    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);

    var srv = "/iServices/Core/HrE/HR/Att/Employee_Activity_Balance.asmx/HR_Att_Employee_Activity_Balance_del";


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
                Emp_Act_Bal_main();
                AlertDissmissalText("Employee Activity Balance Deleted Successfully!", "Warning", "#divEmployee_Activity_Balance", "before");
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divEmployee_Activity_Balance", "before");
            }
        });
}

//clear pop-up
function clearData() {

    jQuery('#inputhiddenEmployeeQID').val('');
    jQuery('#inputhiddenActivityQID').val('');
    jQuery('#inputhiddenSID').val('');

    //basictab
    let Employeeoption = '<option value="">Select</option>\n';
    Employeeoption += '<option id="LoadEmployee" value="Load">Load</option>\n';
    jQuery('#SelectEmployeeQID').empty().append(Employeeoption);

    let Avtivityoption = '<option value="">Select</option>\n';
    Avtivityoption += '<option id="LoadActivity" value="Load">Load</option>\n';
    jQuery('#SelectActivityQID').empty().append(Avtivityoption);

    //let Yearoption = '<option value="">Select</option>\n';
    //Yearoption += '<option id="Load" value="Load">Load</option>\n';
    //jQuery('#SelectYearQID').empty().append(Yearoption);

    //let YearPeriodoption = '<option value="">Select</option>\n';
    //YearPeriodoption += '<option id="LoadPeriod" value="Load">Load</option>\n'
    //jQuery('#SelectPeriodQID').empty().append(YearPeriodoption);

    jQuery('#inputOpening').val(0);
    jQuery('#inputBalance').val(1);

    jQuery('#inputSubtracted').val(0);
    jQuery('#inputAdded').val(0);
    jQuery('#inputPostedBalance').val(0);

    jQuery("#checkboxIsActive").prop("checked", false);

    //trackingtab
    jQuery('#labeliQID').text('-----');
    jQuery('#labeliAccountQID').text('-----');
    jQuery('#labeliEntry').text('-----');
    jQuery('#labeliEntryTime').text('-----');
    jQuery('#labeliEntrySystem').text('-----');
    jQuery('#labeliEntryDevice').text('-----');
    jQuery('#labeliModify').text('-----');
    jQuery('#labeliModifyTime').text('-----');
    jQuery('#labeliModifySystem').text('-----');
    jQuery('#labeliModifyDevice').text('-----');


}

//init
function InitEmployee_Activity_Balance() {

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
                jQuery('#Employee_Activity_BalanceLoad').removeClass(["d-none"]);
                SelectYearCommands();
                FilterActivity();
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#loginform", "after");
                jQuery('#divShowProgress').remove();
            }
        });

}