//QRY Year Period table
function Years_Period_Qry() {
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
    let YearQID = jQuery('#inputhiddeniQID').val();
    argument.push(YearQID);//YearQID
    argument.push('');//iQID
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/iHrP/Year_Periods.asmx/HrP_Year_Periods_Qry";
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

                ShowYearsPeriods(response.d);


            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divSkills", "before");
            }
        });


}
function ShowYearsPeriods(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;
    jQuery('#tbodyYearsPeriod').html('');

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divSkills", "before");
        return;
    }


    var rownumber = 1;

    var rowdetails = '';
    for (c = 0; c < rows.iData.length; ++c) {

        var row = rows.iData[c];
        var YearQID_Name = row["YearQID_Name"]
        var iQID = row["iQID"]
        var iUID = row["iUID"]
        var Name = row["Name"]
        var PersonalFromDate = row["PersonalFromDate"]
        var PersonalToDate = row["PersonalToDate"]
        var SalaryFromDate = row["SalaryFromDate"]
        var SalaryToDate = row["SalaryToDate"]
        var IsClosed = row["IsClosed"]
        var IsActivated = row["IsActivated"]

         $('#hiddeninputIsActivated').val(IsActivated);
        $('#hiddeninputIsClosed').val(IsClosed);
        $('#hiddeninputiQIDnew').val(iQID);
        $('#inputPeriodName').val(Name);
        $('#inputPeriodiUID').val(iUID);
        $('#inputPeriodPersonalFromDate').val(PersonalFromDate);
        $('#inputPeriodPersonalToDate').val(PersonalToDate);
        $('#inputPeriodSalaryFromDate').val(SalaryFromDate);
        $('#inputPeriodSalaryToDate').val(SalaryToDate);

        rowdetails += '<tr class="align-content-center" id="' + iQID + '-tr">';
        rowdetails += '<td class="text-nowrap text-center align-middle" scope="row">' + rownumber + '</td>';

        rowdetails += '<td class="align-middle" id ="' + iQID + '-iUIDField">' + iUID + '</td>';

        rowdetails += '<td class="align-middle" id ="' + iQID + '-YearQID_NameField">' + YearQID_Name + '</td>';
        rowdetails += '<td class="align-middle" id ="' + iQID + '-NameField">' + Name + '</td>';
        rowdetails += '<td class="align-middle" id ="' + iQID + '-PersonalFromDateField">' + PersonalFromDate + '</td>';
        rowdetails += '<td class="align-middle" id ="' + iQID + '-PersonalToDateField">' + PersonalToDate + '</td>';
        rowdetails += '<td class="align-middle" id ="' + iQID + '-SalaryFromDateField">' + SalaryFromDate + '</td>';
        rowdetails += '<td class="align-middle" id ="' + iQID + '-SalaryToDateField">' + SalaryToDate + '</td>';
        rowdetails += '<td class="align-middle" id ="' + iQID + '-IsClosedField">' + IsClosed + '</td>';
        rowdetails += '<td class="align-middle" id ="' + iQID + '-IsActivatedField">' + IsActivated + '</td>';      
        //table rows Controls        
        rowdetails += '<td class="text-center">';
        if (IsActivated === false || IsActivated === 'False' || IsActivated === 'false') {
            rowdetails += '<div class="custom-control custom-checkbox" onchange="setisActive(); UpdateYearPeriod();"> <input type="checkbox" id="checkboxsetIsActivated"> </div>';
        }
        else {
            rowdetails += '<div class="custom-control custom-checkbox"  onchange="setisActive(); UpdateYearPeriod();"> <input type="checkbox" id="checkboxsetIsActivated" checked> </div>';
        }
        rowdetails += '</td>';
        rowdetails += '<td class="text-center">';
        if (IsClosed === false || IsClosed === 'False' || IsClosed === 'false') {
            rowdetails += '<div class="custom-control custom-checkbox" onchange="setisClosed(); UpdateYearPeriod();"> <input type="checkbox" id="checkboxsetIsClosed"> </div>';
        }
        else {
            rowdetails += '<div class="custom-control custom-checkbox" onchange="setisClosed(); UpdateYearPeriod();"> <input type="checkbox" id="checkboxsetIsClosed" checked> </div>';
        }
       
          
        rowdetails += '</td>';
        rowdetails += '<td class="text-center">';        
        rowdetails += '<button class="btn btn-danger btn-sm waves-effect waves-light btn-circle m-2" data-toggle="modal" name="' + iQID + '" onclick="DeleteYearsPeriod(this.name);" data-whatever="@mdo" type="button"><i class="ti-trash"></i></button>';
        //end table rows
        rowdetails += '</td>';
   
        rownumber++;
        rowdetails += '</tr>';
    }
    $('#tbodyYearsPeriod').append(rowdetails);

}

function setisActive() {
    //if ($('#checkboxsetIsActivated'))
    
    let IsActivated = $('#hiddeninputIsActivated').val();    
    if (IsActivated === false || IsActivated === 'False' || IsActivated === 'false') IsActivated = 'True';
    else IsActivated = 'False';
    $('#hiddeninputIsActivatednew').val(IsActivated);
}

function setisClosed() {
    checkboxsetIsClosed
let IsClosed = $('#hiddeninputIsClosed').val();
    if (IsClosed === false || IsClosed === 'False' || IsClosed === 'false') IsClosed = 'True';
    else IsClosed = 'False';
    $('#hiddeninputIsClosednew').val(IsClosed);
}

function UpdateYearPeriod() {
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
    let YearQID = jQuery('#inputhiddeniQID').val();
    argument.push(YearQID); //YearQID
    argument.push(YearQID); //YearQIDOld
    let iQID = $('#hiddeninputiQIDnew').val();
    argument.push(iQID); //iQID
    argument.push(iQID); //iQIDOld
    let iUID = jQuery('#inputPeriodiUID').val();
    argument.push(iUID); //iUID
    let Name = jQuery('#inputPeriodName').val();
    argument.push(Name); //Name
    let PersonalFromDate = jQuery('#inputPeriodPersonalFromDate').val();
    argument.push(PersonalFromDate); //StartDate
    let PersonalToDate = jQuery('#inputPeriodPersonalToDate').val();
    argument.push(PersonalToDate); //end date
    let SalaryFromDate = jQuery('#inputPeriodSalaryFromDate').val();
    argument.push(SalaryFromDate); //StartDate
    let SalaryToDate = jQuery('#inputPeriodSalaryToDate').val();
    argument.push(SalaryToDate); //end date
       
  
    let IsClosed = $('#hiddeninputIsClosednew').val();
    if (IsClosed === null || IsClosed === '') {
        IsClosed = $('#hiddeninputIsClosed').val();
    }   
    argument.push(IsClosed); //IsClosed
   
    let IsActivated = $('#hiddeninputIsActivatednew').val();  
    if (IsActivated === null || IsActivated === '') {
         IsActivated = $('#hiddeninputIsActivated').val();
    }
    argument.push(IsActivated); //IsActivated

   

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/iHrP/Year_Periods.asmx/HrP_Year_Periods_upd";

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
                Years_Period_Qry();
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divSkills", "before");
            }
        }
    );

}

//Insert 
function saveYearsPeriod() {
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
    let YearQID = jQuery('#inputhiddeniQID').val();
    argument.push(YearQID); //YearQID

    argument.push(''); //iQID

    let iUID = jQuery('#inputPeriodiUID').val();
    argument.push(iUID); //iUID

    let Name = jQuery('#inputPeriodName').val();
    argument.push(Name); //Name

    let PersonalFromDate = jQuery('#inputPeriodPersonalFromDate').val();
    argument.push(PersonalFromDate); //StartDate

    let PersonalToDate = jQuery('#inputPeriodPersonalToDate').val();
    argument.push(PersonalToDate); //end date

    let SalaryFromDate = jQuery('#inputPeriodSalaryFromDate').val();
    argument.push(SalaryFromDate); //StartDate

    let SalaryToDate = jQuery('#inputPeriodSalaryToDate').val();
    argument.push(SalaryToDate); //end date

    let IsActivated = '';
    if ($("#checkboxPeriodIsActivated").is(':checked'))
        IsActivated = true;
    else
        IsActivated = false;
    argument.push(IsActivated); //IsActivated

    let IsClosed = '';
    if ($("#checkboxPeriodIsClosed").is(':checked'))
        IsClosed = true;
    else
        IsClosed = false;
    argument.push(IsClosed); //IsClosed

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/iHrP/Year_Periods.asmx/HrP_Year_Periods_Ins";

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
                Years_Period_Qry();
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divSkills", "before");
            }
        }
    );
}

//delete
function DeleteYearsPeriod(iQID) {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);

    let YearQID = $('#inputhiddeniQID').val();
    var argument = [];

    argument.push(YearQID);//YearQID
    argument.push(iQID);//iQID     
    argument.push('');//iDeleteRelatedData
    argument.push('');//iReference


    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);

    var srv = "/iServices/Core/iHrP/Year_Periods.asmx/HrP_Year_Periods_del";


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
                Years_Period_Qry();
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divSkills", "before");
            }
        });
}
